import * as Sentry from "@sentry/node";

// Error reports to a Sentry server, off unless SENTRY_DSN is set. Imported first by
// index.ts so the client exists before the server does. Uncaught exceptions and
// unhandled rejections are reported by the SDK's default integrations; the Fastify
// error handler (index.ts) reports every 5xx of a route. Traces stay with the
// OpenTelemetry tracer (telemetry/): Sentry keeps 10 % only, for an error's context.
// SDK 11 sends no personal data by default (dataCollection), so nothing to turn off.
export const sentryEnabled = Boolean(process.env.SENTRY_DSN);

if (sentryEnabled) {
  Sentry.init({
    dsn: process.env.SENTRY_DSN,
    environment: process.env.SENTRY_ENVIRONMENT || "production",
    release: process.env.SENTRY_RELEASE || undefined,
    tracesSampleRate: Number(process.env.SENTRY_TRACES_SAMPLE_RATE ?? "0.1"),
  });
}

export { Sentry };
