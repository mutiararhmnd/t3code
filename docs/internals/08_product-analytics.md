# Product analytics

Passive product analytics were removed. The server no longer creates an install identity, collects
client owner/device identifiers, emits feature or provider usage events, or exports first-party
relay/mobile connection traces. Clients must not reintroduce an analytics SDK or a persistent
analytics identifier.

## Explicit feedback boundary

The only remaining use of [`AnalyticsService.ts`](../../apps/server/src/telemetry/AnalyticsService.ts)
is `agent.feedback` through [`FeedbackService`](../../apps/server/src/feedback/FeedbackService.ts).
That service scrubs paths, private values, and secret-shaped strings, and only attaches bounded
conversation traces when the user explicitly previews and sends them. Each report is sent under its
own one-off UUID without an install id, owner id, device id, or host properties, so it links to no
install or other report; reports sent without a preview carry only their categories.

Delivery attaches a UUID per report, backs off on failure, and drops batches after bounded retries so
a stuck batch cannot loop forever. Telemetry opt-outs, CI detection, `DO_NOT_TRACK`, and managed
telemetry policy disable this delivery as well.

User-configured OTLP export is separate and remains available; it is controlled by the user's own
server diagnostics settings or standard OTLP environment variables.
