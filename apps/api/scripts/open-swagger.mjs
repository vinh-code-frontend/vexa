import { spawn } from 'node:child_process';

const swaggerUrl = process.env.VEXA_SWAGGER_URL ?? 'http://localhost:5073/swagger/';
const timeoutMs = 60_000;
const pollIntervalMs = 500;
const startedAt = Date.now();

function openBrowser() {
  let command;
  let args;

  if (process.platform === 'darwin') {
    command = 'open';
    args = [swaggerUrl];
  } else if (process.platform === 'win32') {
    command = 'cmd';
    args = ['/c', 'start', '', swaggerUrl];
  } else {
    command = 'xdg-open';
    args = [swaggerUrl];
  }

  const browserProcess = spawn(command, args, { stdio: 'ignore' });
  browserProcess.on('error', error => {
    console.error(`Unable to open Swagger in a browser: ${error.message}`);
    process.exitCode = 1;
  });
  browserProcess.unref();
}

async function waitForSwagger() {
  try {
    const response = await fetch(swaggerUrl, {
      signal: AbortSignal.timeout(1_000),
    });

    if (response.ok || response.status === 301 || response.status === 302) {
      openBrowser();
      return;
    }
  } catch {
    // The API is still starting; retry until the timeout is reached.
  }

  if (Date.now() - startedAt >= timeoutMs) {
    console.error(`Swagger was not available at ${swaggerUrl} within ${timeoutMs / 1_000} seconds.`);
    process.exitCode = 1;
    return;
  }

  setTimeout(waitForSwagger, pollIntervalMs);
}

waitForSwagger();
