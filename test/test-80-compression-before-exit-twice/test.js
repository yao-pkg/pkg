'use strict';

const fs = require('fs');
const path = require('path');

// Opening an asset of a compressed binary extracts it to a temporary folder.
fs.closeSync(fs.openSync(path.join(__dirname, 'data.txt'), 'r'));

// Scheduling work in beforeExit makes Node emit beforeExit a second time.
let rounds = 0;
process.on('beforeExit', () => {
  rounds += 1;
  if (rounds === 1) {
    setTimeout(() => {
      // A file opened after the first cleanup is extracted again.
      const file = path.join(__dirname, 'data.txt');
      fs.closeSync(fs.openSync(file, 'r'));
      console.log(fs.readFileSync(file, 'utf8').trim());
    }, 10);
  }
});
