import assert from 'node:assert/strict';
import { mkdtemp, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';

import { log } from '../../lib/log';
import {
  runPostBuild,
  runPostBuildForTargets,
  runPreBuild,
  runTransform,
} from '../../lib/hooks';
import { STORE_BLOB, STORE_CONTENT, STORE_LINKS } from '../../lib/common';
import type { FileRecords, PkgOptions } from '../../lib/types';

type LogFn = (..._a: unknown[]) => void;
let originals: { info: LogFn; warn: LogFn; error: LogFn };

beforeEach(() => {
  originals = {
    info: log.info as LogFn,
    warn: log.warn as LogFn,
    error: log.error as LogFn,
  };
  log.info = (() => {}) as typeof log.info;
  log.warn = (() => {}) as typeof log.warn;
  log.error = (() => {}) as typeof log.error;
});

afterEach(() => {
  log.info = originals.info as typeof log.info;
  log.warn = originals.warn as typeof log.warn;
  log.error = originals.error as typeof log.error;
});

describe('runPreBuild', () => {
  it('no-op when not set', async () => {
    await runPreBuild({} as PkgOptions);
  });

  it('invokes function form', async () => {
    let called = 0;
    await runPreBuild({ preBuild: () => void called++ } as PkgOptions);
    assert.equal(called, 1);
  });

  it('awaits async function form', async () => {
    let resolved = false;
    await runPreBuild({
      preBuild: async () => {
        await new Promise((r) => setTimeout(r, 5));
        resolved = true;
      },
    } as PkgOptions);
    assert.equal(resolved, true);
  });

  it('rethrows function-form errors', async () => {
    await assert.rejects(
      runPreBuild({
        preBuild: () => {
          throw new Error('boom');
        },
      } as PkgOptions),
      /boom/,
    );
  });

  it('shell form: success exits 0', async () => {
    // `node -e ""` is portable across cmd.exe and POSIX shells; `true` is
    // a Unix shell builtin and isn't recognized by Windows cmd.exe.
    await runPreBuild({ preBuild: 'node -e ""' } as PkgOptions);
  });

  it('shell form: non-zero exit throws with hook name', async () => {
    await assert.rejects(
      runPreBuild({
        preBuild: 'node -e "process.exit(7)"',
      } as PkgOptions),
      /preBuild hook failed.*exit code 7/,
    );
  });
});

describe('runPostBuild', () => {
  it('no-op when not set', async () => {
    await runPostBuild({} as PkgOptions, '/tmp/bin');
  });

  it('function form receives output path', async () => {
    let received: string | undefined;
    await runPostBuild(
      {
        postBuild: (out: string) => {
          received = out;
        },
      } as PkgOptions,
      '/tmp/my-bin',
    );
    assert.equal(received, '/tmp/my-bin');
  });

  it('shell form sees PKG_OUTPUT env with the exact path', async () => {
    // Asserts the *value*, not just presence, so a hook passed the wrong
    // path (or a constant) would fail. The shell exits non-zero on mismatch,
    // which makes runPostBuild reject.
    await runPostBuild(
      {
        postBuild:
          process.platform === 'win32'
            ? 'if not "%PKG_OUTPUT%"=="/tmp/seen" (exit 1)'
            : '[ "$PKG_OUTPUT" = "/tmp/seen" ]',
      } as PkgOptions,
      '/tmp/seen',
    );
  });
});

describe('runPostBuildForTargets', () => {
  it('no-op when postBuild not set (does not iterate targets)', async () => {
    const targets = [{ output: '/tmp/a' }, { output: '/tmp/b' }];
    // Throws if the helper iterates anyway: postBuild is undefined, so the
    // function-form path inside runPostBuild would crash. Reaching the end
    // proves the early-return short-circuit fires.
    await runPostBuildForTargets({} as PkgOptions, targets);
  });

  it('runs sequentially in target order (no overlap)', async () => {
    const events: string[] = [];
    const targets = [{ output: '/tmp/a' }, { output: '/tmp/b' }];
    await runPostBuildForTargets(
      {
        postBuild: async (out: string) => {
          events.push(`start:${out}`);
          await new Promise((r) => setTimeout(r, 5));
          events.push(`end:${out}`);
        },
      } as PkgOptions,
      targets,
    );
    assert.deepEqual(events, [
      'start:/tmp/a',
      'end:/tmp/a',
      'start:/tmp/b',
      'end:/tmp/b',
    ]);
  });

  it('skips targets without an output path', async () => {
    const seen: (string | undefined)[] = [];
    await runPostBuildForTargets(
      {
        postBuild: (out: string) => {
          seen.push(out);
        },
      } as PkgOptions,
      [{ output: '/tmp/a' }, {}, { output: '/tmp/b' }],
    );
    assert.deepEqual(seen, ['/tmp/a', '/tmp/b']);
  });
});

describe('runTransform', () => {
  function makeRecords(): FileRecords {
    return {
      '/snap/a.js': {
        file: '/abs/a.js',
        body: Buffer.from('original'),
        [STORE_BLOB]: true,
      },
      '/snap/b.json': {
        file: '/abs/b.json',
        body: '{"k":1}',
        [STORE_CONTENT]: true,
      },
      // No body and no STORE_BLOB/STORE_CONTENT — should be skipped.
      '/snap/dir': {
        file: '/abs/dir',
        [STORE_LINKS]: ['a.js'],
      },
    };
  }

  it('no-op when transform not set', async () => {
    const records = makeRecords();
    await runTransform({} as PkgOptions, records);
    assert.equal(records['/snap/a.js'].body!.toString(), 'original');
  });

  it('skips records without a content store', async () => {
    const records = makeRecords();
    const seen: string[] = [];
    await runTransform(
      {
        transform: (file: string) => {
          seen.push(file);
        },
      } as PkgOptions,
      records,
    );
    assert.deepEqual(seen.sort(), ['/abs/a.js', '/abs/b.json']);
  });

  it('replaces body when transform returns a string', async () => {
    const records = makeRecords();
    await runTransform(
      {
        transform: (_file: string, contents: Buffer | string) => {
          return contents.toString().toUpperCase();
        },
      } as PkgOptions,
      records,
    );
    assert.equal(records['/snap/a.js'].body, 'ORIGINAL');
    assert.equal(records['/snap/b.json'].body, '{"K":1}');
  });

  it('always hands the hook a Buffer, even for string bodies', async () => {
    const records = makeRecords();
    const types: string[] = [];
    await runTransform(
      {
        transform: (_file, contents) => {
          types.push(Buffer.isBuffer(contents) ? 'buffer' : typeof contents);
        },
      } as PkgOptions,
      records,
    );
    assert.deepEqual(types.sort(), ['buffer', 'buffer']);
  });

  it('inlines a source map when transform returns { code, map }', async () => {
    const records = makeRecords();
    await runTransform(
      {
        transform: () => ({
          code: 'console.log(1)',
          map: { version: 3, sources: ['a.js'], mappings: 'AAAA' },
        }),
      } as PkgOptions,
      records,
    );
    const out = records['/snap/a.js'].body as string;
    assert.match(
      out,
      /^console\.log\(1\)\n\/\/# sourceMappingURL=data:application\/json;charset=utf-8;base64,/,
    );
    const b64 = out.split('base64,')[1].trim();
    const decoded = JSON.parse(Buffer.from(b64, 'base64').toString('utf8'));
    assert.equal(decoded.version, 3);
    assert.equal(decoded.mappings, 'AAAA');
  });

  it('accepts a string map and replaces an existing sourceMappingURL', async () => {
    const records = makeRecords();
    await runTransform(
      {
        transform: () => ({
          code: 'X\n//# sourceMappingURL=old.js.map',
          map: '{"version":3}',
        }),
      } as PkgOptions,
      records,
    );
    const out = records['/snap/a.js'].body as string;
    assert.ok(!out.includes('old.js.map'), 'stale sourceMappingURL leaked');
    assert.match(out, /sourceMappingURL=data:application\/json/);
  });

  it('uses code as-is when { code } carries no map', async () => {
    const records = makeRecords();
    await runTransform(
      { transform: () => ({ code: 'just-code' }) } as PkgOptions,
      records,
    );
    assert.equal(records['/snap/a.js'].body, 'just-code');
  });

  it('rejects { code } of a non-string/non-Buffer type', async () => {
    const records = makeRecords();
    await assert.rejects(
      runTransform(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        { transform: () => ({ code: 42 as any }) } as PkgOptions,
        records,
      ),
      /returned \{ code: number \}; code must be a string or Buffer/,
    );
  });

  it('decodes a Buffer map as JSON text', async () => {
    const records = makeRecords();
    await runTransform(
      {
        transform: () => ({ code: 'X', map: Buffer.from('{"version":3}') }),
      } as PkgOptions,
      records,
    );
    const b64 = (records['/snap/a.js'].body as string).split('base64,')[1];
    assert.deepEqual(JSON.parse(Buffer.from(b64, 'base64').toString()), {
      version: 3,
    });
  });

  it('treats a null or empty map as no map', async () => {
    for (const map of [null, '']) {
      const records = makeRecords();
      await runTransform(
        { transform: () => ({ code: 'X', map }) } as PkgOptions,
        records,
      );
      assert.equal(records['/snap/a.js'].body, 'X');
    }
  });

  it('replaces a trailing CRLF sourceMappingURL on Buffer code', async () => {
    const records = makeRecords();
    await runTransform(
      {
        transform: () => ({
          code: Buffer.from('X\r\n//# sourceMappingURL=old.js.map\r\n'),
          map: '{"version":3}',
        }),
      } as PkgOptions,
      records,
    );
    const out = records['/snap/a.js'].body as string;
    assert.equal(out.match(/sourceMappingURL=/g)?.length, 1);
    assert.ok(!out.includes('old.js.map'), 'stale sourceMappingURL leaked');
  });

  it('rejects { map } of an unsupported type', async () => {
    const records = makeRecords();
    await assert.rejects(
      runTransform(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        { transform: () => ({ code: 'X', map: 42 as any }) } as PkgOptions,
        records,
      ),
      /returned \{ map: number \}; map must be/,
    );
  });

  it('rejects an object without code', async () => {
    const records = makeRecords();
    await assert.rejects(
      runTransform(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        { transform: () => ({ map: { version: 3 } }) as any } as PkgOptions,
        records,
      ),
      /returned object; expected string, Buffer, \{ code, map \}, or undefined/,
    );
  });

  it('replaces body when transform returns a Buffer', async () => {
    const records = makeRecords();
    await runTransform(
      {
        transform: () => Buffer.from([1, 2, 3]),
      } as PkgOptions,
      records,
    );
    const out = records['/snap/a.js'].body as Buffer;
    assert.ok(Buffer.isBuffer(out));
    assert.deepEqual([...out], [1, 2, 3]);
  });

  it('keeps original body when transform returns undefined', async () => {
    const records = makeRecords();
    await runTransform({ transform: () => undefined } as PkgOptions, records);
    assert.equal(records['/snap/a.js'].body!.toString(), 'original');
  });

  it('rejects non-Buffer/non-string return', async () => {
    const records = makeRecords();
    await assert.rejects(
      runTransform(
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        { transform: () => 42 as any } as PkgOptions,
        records,
      ),
      /transform hook for "\/abs\/a\.js" returned number/,
    );
  });

  it('async transform is awaited', async () => {
    const records = makeRecords();
    await runTransform(
      {
        transform: async (_file: string, contents: Buffer | string) => {
          await new Promise((r) => setTimeout(r, 1));
          return `[${contents.toString()}]`;
        },
      } as PkgOptions,
      records,
    );
    assert.equal(records['/snap/a.js'].body, '[original]');
  });

  it('user errors surface with the file path', async () => {
    const records = makeRecords();
    await assert.rejects(
      runTransform(
        {
          transform: () => {
            throw new Error('user died');
          },
        } as PkgOptions,
        records,
      ),
      /transform hook threw for "\/abs\/a\.js": user died/,
    );
  });

  it('loads body from disk when not preloaded, then caches it', async () => {
    const tmp = await mkdtemp(join(tmpdir(), 'pkg-transform-'));
    const file = join(tmp, 'src.js');
    await writeFile(file, 'from-disk');
    try {
      const records: FileRecords = {
        '/snap/src.js': { file, [STORE_BLOB]: true },
      };
      const seen: string[] = [];
      await runTransform(
        {
          transform: (_file: string, contents: Buffer | string) => {
            seen.push(contents.toString());
            return undefined; // leave unchanged
          },
        } as PkgOptions,
        records,
      );
      // transform saw the on-disk bytes...
      assert.deepEqual(seen, ['from-disk']);
      // ...and the loaded body is cached so packer/sea-assets don't re-read.
      assert.equal(records['/snap/src.js'].body!.toString(), 'from-disk');
    } finally {
      await rm(tmp, { recursive: true, force: true });
    }
  });

  it('surfaces a disk read failure with the file path', async () => {
    const records: FileRecords = {
      '/snap/missing.js': {
        file: '/abs/does/not/exist.js',
        [STORE_BLOB]: true,
      },
    };
    await assert.rejects(
      runTransform({ transform: () => undefined } as PkgOptions, records),
      /transform hook: failed to read "\/abs\/does\/not\/exist\.js":/,
    );
  });
});
