'use strict';

const fs = require('fs');
const path = require('path');

// Test existsSync
console.log('exists-index:' + fs.existsSync(path.join(__dirname, 'index.js')));
console.log('exists-missing:' + fs.existsSync(path.join(__dirname, 'nope.js')));

// Test statSync
const stat = fs.statSync(path.join(__dirname, 'index.js'));
console.log('stat-isFile:' + stat.isFile());
console.log('stat-isDir:' + stat.isDirectory());

const dirStat = fs.statSync(__dirname);
console.log('dir-isFile:' + dirStat.isFile());
console.log('dir-isDir:' + dirStat.isDirectory());

// Test readdirSync
const entries = fs.readdirSync(__dirname).sort();
console.log('readdir:' + entries.join(','));

// Test readFileSync
const content = fs.readFileSync(path.join(__dirname, 'data.json'), 'utf8');
const parsed = JSON.parse(content);
console.log('readFile:' + parsed.test);

// Test opening a packaged file through a virtual file descriptor.
const fd = fs.openSync(path.join(__dirname, 'data.json'), 'r');
const buffer = Buffer.alloc(64);
const bytesRead = fs.readSync(fd, buffer, 0, buffer.length, 0);
console.log('open-fstat:' + (fs.fstatSync(fd).size > 0));
console.log(
  'open-read:' +
    buffer.subarray(0, bytesRead).toString('utf8').includes('"test": "ok"'),
);
fs.closeSync(fd);

// Test openSync's error path for a missing packaged file.
try {
  fs.openSync(path.join(__dirname, 'does-not-exist.txt'), 'r');
  console.log('open-missing:no-error');
} catch (e) {
  console.log('open-missing:' + e.code);
}

// Test error path: statSync on non-existent file should throw
try {
  fs.statSync(path.join(__dirname, 'does-not-exist.txt'));
  console.log('stat-missing:no-error');
} catch (e) {
  console.log('stat-missing:' + e.code);
}

// Test error path: readFileSync on non-existent file should throw
try {
  fs.readFileSync(path.join(__dirname, 'does-not-exist.txt'));
  console.log('read-missing:no-error');
} catch (e) {
  console.log('read-missing:' + e.code);
}

// Regression: directory lookups with trailing slash must resolve (issue #260).
// Libraries like nestjs-i18n append '/' to __dirname; classic pkg strips it
// via normalizePath, SEA must do the same in the manifest-key normalizer.
const dirSlash = __dirname + '/';
console.log('exists-dir-slash:' + fs.existsSync(dirSlash));
console.log('stat-dir-slash-isDir:' + fs.statSync(dirSlash).isDirectory());
console.log('readdir-dir-slash:' + fs.readdirSync(dirSlash).sort().join(','));
try {
  fs.accessSync(dirSlash);
  console.log('accessSync-dir-slash:ok');
} catch (e) {
  console.log('accessSync-dir-slash:' + e.code);
}

require('fs/promises')
  .access(dirSlash)
  .then(function () {
    console.log('access-promise-dir-slash:ok');
  })
  .catch(function (e) {
    console.log('access-promise-dir-slash:' + e.code);
  });
