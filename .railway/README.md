# Portfolio deployment

[Portfolio production](https://railway.com/project/de8e9491-219c-46a4-b143-a431355cca49?environmentId=06178815-7d8e-44ed-8896-fcfced3ed2de) uses the GitHub repository `tymzar/tymon-zarski` on `master`. Check the deployment status for the pushed commit in GitHub or Railway.

## Infrastructure changes

Use Node 24, the pnpm version in package.json and Railway CLI 5.77.1 or newer. Sign in to the workspace that owns Portfolio. Run these commands from the repository root.

```sh
railway link --project de8e9491-219c-46a4-b143-a431355cca49 --environment production
railway status
pnpm install --frozen-lockfile
railway config plan --environment production
```

The configuration assumes the GitHub service is named `tymon-zarski`. Confirm the service name and review the plan for unexpected creations, deletions or variable changes before running `railway config apply --environment production`. A GitHub source deployment and an infrastructure apply are separate operations.

## Domains

Railway requires separate registration for custom domains. Check `railway domain list` on the production service before adding a hostname. Use `railway domain status tymonzar.ski` and `railway domain status www.tymonzar.ski` to verify the Cloudflare records.
