# Kozmonotizen

[kozmonotizen.neocities.org](https://kozmonotizen.neocities.org/)

GitHub Actions publishes files under `public/` on pushes to `main` that change that directory. The workflow checks the target site before uploading. Files absent from this repository are never deleted from Neocities.

Set `NEOCITIES_API_KEY` under Settings → Secrets and variables → Actions. Keep credentials out of this public repository. Run the workflow manually to verify the connection before adding site files.
