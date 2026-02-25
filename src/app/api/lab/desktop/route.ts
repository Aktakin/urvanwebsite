import { NextResponse } from 'next/server';
import { exec } from 'node:child_process';
import { promisify } from 'node:util';

const execAsync = promisify(exec);

const CONTAINER_NAME = 'urvan-lab-desktop';
const DESKTOP_URL = 'http://localhost:3001/';
const IMAGE = 'lscr.io/linuxserver/webtop:ubuntu-xfce';

const run = async (command: string) => {
  const { stdout } = await execAsync(command);
  return stdout.trim();
};

export async function POST() {
  try {
    const status = await run(`docker ps -a --filter "name=${CONTAINER_NAME}" --format "{{.Status}}"`);

    if (!status) {
      await run(
        `docker run -d --name ${CONTAINER_NAME} -p 3001:3000 -e PUID=1000 -e PGID=1000 -e TZ=UTC -e TITLE=UrvanLab --shm-size="1gb" ${IMAGE}`
      );
    } else if (!status.toLowerCase().startsWith('up')) {
      await run(`docker start ${CONTAINER_NAME}`);
    }

    return NextResponse.json({
      ok: true,
      url: DESKTOP_URL,
    });
  } catch (error: any) {
    const rawMessage = error?.message || 'Failed to start docker desktop environment.';
    const isDockerDaemonDown =
      rawMessage.includes('dockerDesktopLinuxEngine') ||
      rawMessage.includes('docker API') ||
      rawMessage.toLowerCase().includes('daemon is running');

    if (isDockerDaemonDown) {
      return NextResponse.json(
        {
          ok: false,
          error:
            'Docker Desktop is not running. Start Docker Desktop first, wait until it shows "Engine running", then click "Launch Virtual Machine" again.',
        },
        { status: 503 }
      );
    }

    return NextResponse.json(
      {
        ok: false,
        error: rawMessage,
      },
      { status: 500 }
    );
  }
}
