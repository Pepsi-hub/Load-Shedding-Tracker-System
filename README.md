# Load Shedding Tracker

A React and TypeScript prototype for exploring load shedding schedules and outage trends in South Africa. It ships with simulated schedules and example areas, so the dashboard works without accounts, API keys or an external service.

![Dashboard showing simulated outage schedules and sample activity](docs/dashboard.png)

## Try the prototype

[Open the live demo](https://pepsi-hub.github.io/Load-Shedding-Tracker-System/).

- **Dashboard.** Review example outage statuses, the next scheduled outage and a sample activity feed.
- **Schedule.** Browse example schedules by month and see upcoming outages.
- **Areas.** Add, edit or remove example areas during your session.
- **Analytics.** Compare outage counts and scheduled duration across sample areas and date ranges.

Refresh the page to reset the sample data. This prototype has no live Eskom or municipal feed, notifications, GPS reporting or authentication. Use your municipality's official sources for outage information.

## Run locally

Use Node.js 22.12 or later.

```sh
cd LoadSheddingTracker
npm ci
npm run dev
```

Run `npm run lint` for the TypeScript and ESLint checks and `npm run build` for the production build.
