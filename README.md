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

## Project videos and media storage

Projects can include a video URL or upload an MP4, WebM, or OGG file through
the **Project Gallery Videos** field in Keystatic. The project gallery supports
image uploads and separate video uploads. URL embeds support YouTube, Vimeo,
and Google Drive preview links.
Uploaded files are stored in `public/assets` and served by the site.

The **Publish Keystatic content** workflow copies files in `public/assets` to a
`Portfolio-Media-Backup` folder in Google Drive after publishing CMS updates.
The copy is additive: removing a file from the repository does not delete its
Drive backup.

To enable the backup:

1. Make sure the updated `publish-keystatic.yml` workflow is pushed to the
   repository's `main` branch.
2. In [Google Cloud Console](https://console.cloud.google.com/), create/select
   a project and enable **Google Drive API** under **APIs & Services → Library**.
3. Configure the OAuth consent screen under **Google Auth Platform**. Enter an
   app name and support email; if the audience is External and the app is in
   Testing, add the Google account that will own the backup as a test user.
4. Under **Google Auth Platform → Clients**, create an OAuth client with
   application type **Desktop app**. Save its client ID and client secret.
5. Install [rclone for Windows](https://rclone.org/downloads/) and confirm
   `rclone version` works in PowerShell. Run `rclone config` and create a new
   remote named `gdrive`:
   - Select storage type **Google Drive**.
   - Enter the OAuth client ID and client secret from step 4.
   - Select scope **drive.file**.
   - Leave the service account file blank, keep advanced settings at their
     defaults, and complete browser authorization using the account from step 3.
6. Run `rclone config show gdrive` locally. Copy the complete JSON value on the
   `token =` line (including `{}`); do not copy it into chat or commit it.
7. In the GitHub repository, open **Settings → Secrets and variables → Actions**
   and add repository secrets with these exact names:
   - `GDRIVE_CLIENT_ID`: OAuth client ID from step 4.
   - `GDRIVE_CLIENT_SECRET`: OAuth client secret from step 4.
   - `GDRIVE_TOKEN`: complete token JSON from step 6.
8. Open **Actions → Publish Keystatic content → Run workflow** to test it.
   After a successful run, check **My Drive → Portfolio-Media-Backup**. The
   folder is created automatically. Future Keystatic publishes will back up
   new or changed files from `public/assets`.

Do not share these credentials in chat or commit them to the repository. Until
the secrets are configured, publishing continues and the workflow reports that
the Drive backup was skipped. Files deleted from `public/assets` are not deleted
from Drive. For reliable public video delivery, use a video host or CDN rather
than relying on Drive. If the OAuth app remains in Testing, Google may expire
its refresh token after seven days; keep the app in Production for a durable
backup connection, following any verification requirements Google presents.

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
