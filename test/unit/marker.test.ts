import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, describe, it } from 'node:test';

import { buildMarker } from '../../lib/config';
import walk from '../../lib/walker';

describe('buildMarker', () => {
  const inputJson = {
    name: 'app',
    dependencies: { foo: '1.0.0' },
    pkg: { scripts: ['old.js'] },
  };

  it('keeps the package.json fields that .pkgrc does not set', () => {
    const marker = buildMarker(
      { pkg: { scripts: ['new.js'] } },
      path.join('app', '.pkgrc'),
      inputJson,
      path.join('app', 'package.json'),
    );

    assert.deepEqual(marker, {
      config: { ...inputJson, pkg: { scripts: ['new.js'] } },
      base: 'app',
      configPath: path.join('app', '.pkgrc'),
      toplevel: true,
    });
  });

  it('lets a package-like config file override package.json', () => {
    const configJson = { name: 'other', files: ['data.txt'] };
    const marker = buildMarker(configJson, '.pkgrc', inputJson, 'package.json');

    assert.deepEqual(marker.config, { ...inputJson, ...configJson });
  });
});

describe('dependencies declared next to a .pkgrc', () => {
  let dir: string;

  before(() => {
    dir = fs.realpathSync(fs.mkdtempSync(path.join(os.tmpdir(), 'marker-')));
    const write = (file: string, content: string) => {
      fs.mkdirSync(path.dirname(path.join(dir, file)), { recursive: true });
      fs.writeFileSync(path.join(dir, file), content);
    };
    // The dynamic require is invisible to the walker, so only the declared
    // dependency can bring foo in.
    write('index.js', "const name = 'foo';\nrequire(name);\n");
    write('.pkgrc', '{"scripts": ["index.js"]}');
    write('node_modules/foo/package.json', '{"name": "foo"}');
    write('node_modules/foo/index.js', 'module.exports = 1;\n');
  });

  after(() => fs.rmSync(dir, { recursive: true, force: true }));

  it('are bundled', async () => {
    const marker = buildMarker(
      { pkg: { scripts: ['index.js'] } },
      path.join(dir, '.pkgrc'),
      { name: 'app', main: 'index.js', dependencies: { foo: '1.0.0' } },
      path.join(dir, 'package.json'),
    );
    const { records } = await walk(
      marker,
      path.join(dir, 'index.js'),
      undefined,
      {},
    );

    assert.ok(records[path.join(dir, 'node_modules', 'foo', 'index.js')]);
  });
});
