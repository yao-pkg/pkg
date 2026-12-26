import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';

import { normalizePath } from '../../lib/common';
import type { Marker } from '../../lib/types';
import walker from '../../lib/walker';

describe('walker config globs', () => {
  let tmp: string;

  before(() => {
    tmp = fs.realpathSync(
      fs.mkdtempSync(path.join(os.tmpdir(), 'pkg-walker-')),
    );
  });

  after(() => {
    fs.rmSync(tmp, { recursive: true, force: true });
  });

  // Creates a project in `dirname`, walks it and returns the files that were
  // collected, relative to the project.
  async function walk(dirname: string, config: Marker['config']) {
    const base = path.join(tmp, dirname, 'project');

    for (const file of [
      'index.js',
      'assets/a.txt',
      'assets/b.txt',
      'lib/util.js',
      '../shared/c.txt',
    ]) {
      const full = path.join(base, file);
      fs.mkdirSync(path.dirname(full), { recursive: true });
      fs.writeFileSync(full, '');
    }

    const { records } = await walker(
      {
        config,
        base,
        configPath: path.join(base, 'package.json'),
        toplevel: true,
      },
      path.join(base, 'index.js'),
      undefined,
      {},
    );

    return Object.keys(records)
      .filter((file) => fs.statSync(file).isFile())
      .map((file) => path.relative(normalizePath(base), file))
      .map((file) => file.replace(/\\/g, '/'))
      .sort();
  }

  for (const dirname of ['plain', 'Code (Test)', '[id]', '{a,b}']) {
    it(`collects assets and scripts when the project is in "${dirname}"`, async () => {
      const files = await walk(dirname, {
        pkg: {
          assets: ['assets/**/*', '!assets/b.txt', '../shared/*.txt'],
          scripts: ['/lib/*.js'],
        },
      });

      assert.deepEqual(files, [
        '../shared/c.txt',
        'assets/a.txt',
        'index.js',
        'lib/util.js',
      ]);
    });
  }

  it('collects files of a parent directory pattern', async () => {
    const files = await walk('Parent (Test)', {
      pkg: { assets: ['../**/*.txt'], scripts: [] },
    });

    assert.deepEqual(files, [
      '../shared/c.txt',
      'assets/a.txt',
      'assets/b.txt',
      'index.js',
    ]);
  });

  it('collects package.json "files" when the project path has parentheses', async () => {
    const files = await walk('Files (Test)', { files: ['assets'] });

    assert.deepEqual(files, ['assets/a.txt', 'assets/b.txt', 'index.js']);
  });
});
