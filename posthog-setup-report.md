<wizard-report>
# PostHog post-wizard report

The wizard has completed a deep integration of PostHog into your DevEvent Next.js App Router project. The following changes were made:

- **`instrumentation-client.ts`** (new): Initializes PostHog client-side using the Next.js 15.3+ instrumentation hook. Configured with a reverse proxy (`/ingest`), exception capture, and debug mode in development.
- **`next.config.ts`** (updated): Added reverse proxy rewrites routing `/ingest/*` to PostHog's ingestion endpoint, and `/ingest/static/*` and `/ingest/array/*` to the assets CDN. Also set `skipTrailingSlashRedirect: true`.
- **`components/ExploreBtn.tsx`** (updated): Added `posthog.capture("explore_events_clicked")` inside the existing `onClick` handler.
- **`components/EventCard.tsx`** (updated): Converted to a client component (`"use client"`) and added `posthog.capture("event_card_clicked", { title, slug, location, date })` on the Link's `onClick`.
- **`.env.local`** (new): Added `NEXT_PUBLIC_POSTHOG_PROJECT_TOKEN` and `NEXT_PUBLIC_POSTHOG_HOST` environment variables.

| Event Name | Description | File |
|---|---|---|
| `explore_events_clicked` | User clicks the 'Explore Events' CTA button on the homepage hero section | `components/ExploreBtn.tsx` |
| `event_card_clicked` | User clicks on an event card to navigate to the event detail page | `components/EventCard.tsx` |

## Next steps

We've built some insights and a dashboard for you to keep an eye on user behavior, based on the events we just instrumented:

- [Analytics basics dashboard](/dashboard/1623300)
- [Explore Events Clicks Over Time](/insights/J6yInlET) — daily trend of CTA button clicks
- [Event Card Clicks Over Time](/insights/ovMDlvj2) — daily unique users clicking event cards
- [Homepage to Event Click Funnel](/insights/zp8N8172) — conversion funnel from CTA → event card click
- [Total Explore Clicks (30 days)](/insights/shdkTt8e) — bold number total for the last 30 days
- [Both Events Side by Side](/insights/fKjIU4ap) — compare both events on one chart

### Agent skill

We've left an agent skill folder in your project. You can use this context for further agent development when using Claude Code. This will help ensure the model provides the most up-to-date approaches for integrating PostHog.

</wizard-report>
