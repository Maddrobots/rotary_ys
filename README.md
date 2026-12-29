# Rotary District 5030 Youth Services

Public website for District 5030 Youth Services: RYLA, Youth Exchange, Interact clubs, youth protection, leadership, search, and a contact form.

The public site has no visitor accounts. Volunteer editors update content through Decap CMS at `/admin`.

## Run locally

Requires Node.js 20.3 or newer.

```bash
npm install
npm run dev
```

Open [http://localhost:4321](http://localhost:4321).

To edit content locally, run the site and the editor backend together:

```bash
npm run edit
```

Then open [http://localhost:4321/admin](http://localhost:4321/admin) and choose **Login**. Changes are saved directly to the files in `src/content/` and `public/uploads/`.

## Build

```bash
npm run build
npm run preview
```

The finished site is written to `dist/`.

## Where things live

| Path | Purpose |
| --- | --- |
| `src/content/` | Editable content for pages, programs, clubs, leaders, events, and site settings |
| `src/content/config.ts` | Rules for each content field |
| `src/pages/` | Page templates |
| `src/components/` | Shared photo, document, video, event, and leader pieces |
| `src/styles/global.css` | Colors and layout |
| `public/admin/config.yml` | Fields shown in the volunteer editor |
| `public/uploads/` | Photos, documents, and videos uploaded by editors |
| `public/documents/` | The initial Youth Protection Policy PDF |
| `functions/api/` | GitHub sign-in for editors on Cloudflare Pages |

If you add a content field, update both `src/content/config.ts` and `public/admin/config.yml`.

## Publish on Cloudflare Pages

1. Push this project to a GitHub repository.
2. In `public/admin/config.yml`, replace `OWNER/rotary_ys` with that repository.
3. Create a Cloudflare Pages project from the repository. Use build command `npm run build` and output directory `dist`.
4. Add the custom domain and set the `SITE_URL` environment variable to the full address, such as `https://example.org`.
5. Create a GitHub OAuth app with the callback URL `https://YOUR-DOMAIN/api/callback`.
6. Add `GITHUB_CLIENT_ID` and `GITHUB_CLIENT_SECRET` as encrypted Cloudflare Pages variables. The editor asks GitHub for repository access. Set `GITHUB_SCOPE` only if you need to override that request.
7. Give each editor write access to the GitHub repository. They sign in at `/admin`, and each saved change republishes the site.

Cloudflare Pages hosting is free at this scale, so the yearly cost is mainly the domain.

## Contact form

By default the form opens the visitor’s email app with a message addressed to the contact email in **Site settings**. To receive submissions directly, create a form with a service such as Formspree and paste its URL into **Form delivery address**.

## Content still needed from the district

- Complete Interact club roster
- Confirmed 2026–2027 Youth Exchange chair name and photo
- Leader photos
- Current-year Youth Protection Policy PDF, when a newer file replaces the 2024–25 edition
- Final contact inbox for the form

See [EDITORS.md](EDITORS.md) for volunteer update instructions.
