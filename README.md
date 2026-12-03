# Bhakti Yog Foundation Nepal

Use Node.js 24 and install dependencies with `npm ci`. Start the local site with
`npm run dev`. For ordinary Next.js hosting use `npm run build` and `npm start`.

## GitHub Pages

Select **Settings → Pages → Build and deployment → Source: GitHub Actions**.
The [Pages workflow](.github/workflows/pages.yml) builds and deploys on pushes
to `main`, or can be run manually. It uses the Pages URL to set the repository
base path. No generated output needs to be committed.

The public foundation pages are static. Login requires a separately hosted
HTTPS API: set the repository Actions variable `NEXT_PUBLIC_API_URL` to the
public API URL before building, and configure that backend to allow credentialed
requests from the Pages origin. Pages does not host the backend.

To reproduce the Pages export locally (PowerShell):

```powershell
$env:GITHUB_PAGES = "true"
$env:NEXT_PUBLIC_BASE_PATH = "/project_bhaktiyog_client"
npm run build
```

The generated site is in `out/`. Serve it **under the configured base path** to
test it, or build with an empty base path for a domain-root static preview.
