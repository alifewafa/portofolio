# Portfolio CMS

Astro portfolio with Keystatic CMS for projects and portfolio content.

## Development

```sh
npm install
npm run dev
```

Open `http://localhost:4321/keystatic` for the CMS.
The CMS uses Keystatic Cloud in local development and production.

## Analytics

Metricool tracking is loaded across site pages from `src/layouts/MainLayout.astro`.

## Publishing CMS changes

Keystatic Cloud saves edits to the `update-project` branch. GitHub Actions
automatically merges that branch into `main`, which triggers the production
deployment. Check the **Publish Keystatic content** workflow in the Actions tab
if an update does not appear; merge conflicts or permission issues are reported
there.

## Menu and redirects

Use the **Menu dan redirect** setting in Keystatic to edit the links displayed
in the hero section and define URL redirects. Redirect paths must start with
`/` (for example, `/cv`) and point to a non-empty destination. Redirect changes
are applied when the site is rebuilt and deployed.

## Keystatic Cloud setup

1. Create a project at https://keystatic.com/cloud.
2. Connect the project to this repository and grant it access to this repository only.
3. The Cloud project slug is configured in `keystatic.config.ts`; no environment variables are required.

CMS access is controlled by Keystatic Cloud authentication and team membership.

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
