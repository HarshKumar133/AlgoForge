export function createExecutionQueue(maxConcurrent: number) {
  let active = 0;
  const waiters: Array<() => void> = [];

  const acquire = async () => {
    if (active < maxConcurrent) {
      active += 1;
      return;
    }

    await new Promise<void>((resolve) => {
      waiters.push(() => {
        active += 1;
        resolve();
      });
    });
  };

  const release = () => {
    active = Math.max(0, active - 1);
    const next = waiters.shift();
    if (next) {
      next();
    }
  };

  return {
    async run<T>(task: () => Promise<T>) {
      await acquire();
      try {
        return await task();
      } finally {
        release();
      }
    },
    stats() {
      return {
        active,
        queued: waiters.length,
        maxConcurrent
      };
    }
  };
}
