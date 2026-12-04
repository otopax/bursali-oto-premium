export async function register() {
  const sentryEnabled = Boolean(process.env.SENTRY_DSN || process.env.NEXT_PUBLIC_SENTRY_DSN);
  if (process.env.NEXT_RUNTIME === 'nodejs') {
    if (sentryEnabled) {
      await import('../sentry.server.config');
    }
    const { startEventLoopMonitor } = require('./lib/event-loop-monitor');
    startEventLoopMonitor();
  }
  if (process.env.NEXT_RUNTIME === 'edge' && sentryEnabled) {
    await import('../sentry.edge.config');
  }
}
