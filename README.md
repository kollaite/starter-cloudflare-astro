# Cloudflare + Astro

A website or app on Cloudflare Workers, with Astro, React and Tailwind. Pages are static; API routes run on Workers.

## Run it

You need [Node.js](https://nodejs.org) 22.23.4 or newer. You don't need a Cloudflare account.

```sh
npm install
npm run dev
```

Open http://localhost:4321. Set `PORT` to use another port.

## Change it

- `src/pages/index.astro`: the home page. Every file in `src/pages/` is a route.
- `src/pages/api/hello.ts`: an API route that runs on Workers.
- `src/components/ApiCheck.tsx`: a React component that calls it.

## Deploy

Every push to the default branch deploys. Set it up once:

1. In Cloudflare, open **Workers & Pages**. On a new account this sets up your free `workers.dev` address. Copy the **Account ID** there.
2. [Create an API token](https://dash.cloudflare.com/profile/api-tokens) from the **Edit Cloudflare Workers** template.
3. In your GitHub repository, open **Settings › Secrets and variables › Actions** and add two secrets: `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID`.
4. Push, or run **Check and deploy** from the **Actions** tab.

The first deploy creates the Worker, named after your repository. The site's address is in the deploy log. Until the secrets are there, the deploy is skipped.

**To choose the name yourself,** replace `process.env.WORKER_NAME || "…"` in `cloudflare.config.ts` with your own. Do this before renaming the repository, or before running `npm run deploy` from your computer. A new name means a new Worker.

**To use your own domain,** add `domains: ["example.com"]` to the worker in `cloudflare.config.ts`. The domain has to be in the same Cloudflare account.

## Variables

`APP_NAME` shows how a variable works. For this computer, copy `.env.example` to `.env`. For deploys, add a repository **variable** named `APP_NAME` in GitHub. To add another, follow [CLAUDE.md](CLAUDE.md#add-a-variable).

## License

[MIT](LICENSE)
