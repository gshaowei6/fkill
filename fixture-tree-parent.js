import childProcess from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import process from 'node:process';

const child = childProcess.spawn(process.execPath, ['--eval', 'setInterval(() => {}, 1000 * 1000);'], {
	detached: true,
	stdio: 'ignore',
});

child.unref();

const readyFile = path.join(os.tmpdir(), `fkill-tree-ready-${process.pid}`);
fs.writeFileSync(readyFile, JSON.stringify({childPid: child.pid}));

setInterval(() => {}, 1000 * 1000);
