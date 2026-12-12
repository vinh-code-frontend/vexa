import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const apiDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const apiProcess = spawn('dotnet', ['run'], {
  cwd: path.join(apiDirectory, 'src', 'Vexa.Api'),
  stdio: 'inherit',
});
const swaggerProcess = spawn(
  process.execPath,
  [path.join(apiDirectory, 'scripts', 'open-swagger.mjs')],
  { stdio: 'inherit' },
);

let shuttingDown = false;

function stopProcesses(signal) {
  if (shuttingDown) {
    return;
  }

  shuttingDown = true;
  swaggerProcess.kill('SIGTERM');
  apiProcess.kill(signal);
}

process.on('SIGINT', () => stopProcesses('SIGINT'));
process.on('SIGTERM', () => stopProcesses('SIGTERM'));

apiProcess.on('exit', (code, signal) => {
  swaggerProcess.kill('SIGTERM');

  if (!shuttingDown) {
    process.exitCode = code ?? (signal ? 1 : 0);
  }
});
