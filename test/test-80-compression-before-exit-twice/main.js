#!/usr/bin/env node

'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const assert = require('assert');
const utils = require('../utils.js');

assert(!module.parent);
assert(__dirname === process.cwd());

const target = process.argv[2] || 'host';
const ext = process.platform === 'win32' ? '.exe' : '';
const output = 'output' + ext;

utils.pkg.sync(
  ['--target', target, '--compress', 'GZip', '--output', output, '.'],
  {
    expect: 0,
  },
);

// A private cache dir lets the test check that no temporary folder is left.
const cacheRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'pkg-test-80-'));
try {
  const log = utils.spawn.sync(path.join(__dirname, output), [], {
    cwd: __dirname,
    env: { ...process.env, PKG_NATIVE_CACHE_PATH: cacheRoot },
    expect: 0,
  });
  assert.strictEqual(log, 'hello\n');
  const left = fs
    .readdirSync(path.join(cacheRoot, 'pkg'))
    .filter((name) => name.startsWith('tmp-'));
  assert.deepStrictEqual(left, []);
} finally {
  fs.rmSync(cacheRoot, { recursive: true, force: true });
  utils.vacuum.sync(output);
}
