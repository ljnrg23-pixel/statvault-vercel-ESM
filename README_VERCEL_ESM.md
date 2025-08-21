
# Vercel (ESM) Step-by-step

This version uses **ESM** (`import`/`export`) which Vercel supports cleanly for API functions.

## Deploy
1. Download `StatVault_Vercel_ESM.zip` and unzip.
2. Push the folder to a GitHub repo (or use Vercel’s drag-and-drop import).
3. On Vercel → New Project → Import → pick the repo.
   - Framework Preset: **Other**
   - Build Command: *(leave empty)*
   - Output Directory: *(leave empty)*
4. Deploy. Test:
   - `https://YOUR-VERCEL-APP.vercel.app/api/schema` → JSON appears.

## Connect to Custom GPT
- Use the `openapi.yaml` from this folder when creating the **Action**.
- Set server URL to `https://YOUR-VERCEL-APP.vercel.app/api`.

## Notes
- Endpoints: `/api/sync`, `/api/act`, `/api/schema`.
- If you see “require is not defined” errors, you likely deployed the CommonJS version; use this ESM package instead.
