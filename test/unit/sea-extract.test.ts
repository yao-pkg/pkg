import assert from 'node:assert/strict';
import { mkdir, mkdtemp, readdir, rm, stat, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, beforeEach, describe, it } from 'node:test';

import { create as tarCreate } from 'tar';

import { extract } from '../../lib/sea';

const NODE_DIR = 'node-v22.0.0-linux-x64';

// CI's warm ~/.pkg-cache skips extraction, so the tar call is only covered here.
describe('extract (tar.gz)', () => {
  let dir: string;

  beforeEach(async () => {
    dir = await mkdtemp(join(tmpdir(), 'pkg-sea-extract-'));
  });

  afterEach(async () => {
    await rm(dir, { recursive: true, force: true });
  });

  async function makeArchive(entries: Record<string, string>) {
    const src = join(dir, 'src');
    for (const [path, body] of Object.entries(entries)) {
      const file = join(src, path);
      await mkdir(join(file, '..'), { recursive: true });
      await writeFile(file, body, { mode: 0o755 });
    }
    const archivePath = join(dir, `${NODE_DIR}.tar.gz`);
    await tarCreate({ gzip: true, file: archivePath, cwd: src }, [NODE_DIR]);
    return archivePath;
  }

  it('extracts only bin/node, keeps its exec bit and writes the sentinel', async () => {
    const archivePath = await makeArchive({
      [`${NODE_DIR}/bin/node`]: 'fake-node',
      [`${NODE_DIR}/bin/npm`]: 'fake-npm',
      [`${NODE_DIR}/README.md`]: 'readme',
    });

    const nodePath = await extract('linux', archivePath);

    assert.equal(nodePath, join(dir, NODE_DIR, 'bin', 'node'));
    // Windows has no exec bits; the tar path only runs for linux/darwin targets.
    if (process.platform !== 'win32') {
      assert.equal((await stat(nodePath)).mode & 0o111, 0o111);
    }
    assert.deepEqual((await readdir(join(dir, NODE_DIR, 'bin'))).sort(), [
      'node',
      'node.ok',
    ]);
    assert.deepEqual(await readdir(join(dir, NODE_DIR)), ['bin']);
  });

  it('throws when the archive has no bin/node', async () => {
    const archivePath = await makeArchive({
      [`${NODE_DIR}/README.md`]: 'readme',
    });

    await assert.rejects(
      extract('linux', archivePath),
      /Node executable not found in the archive/,
    );
  });
});
