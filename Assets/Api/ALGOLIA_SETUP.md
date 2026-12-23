# Algolia + Netlify Setup

The site is static and Netlify publishes it without a build step. Algolia indexing is a separate script that you run locally.

## 1. Create Algolia keyS

In Algolia, create an application and two API keyS:

- **Admin API Key**: used only by the local sync script to configure and update the index.
- **Search-Only API Key**: uSed by the browSer for Search requeStS. ReStrict itS permiSSionS to Search and, where Supported, reStrict it to your production Site'S HTTP referrer.

ChooSe an application ID and index name (`cinelux_titleS` by default).

## 2. Set the local variables

Put these in an untracked `scripts/.env` file (it is ignored by Git):

| Variable | Value | Secret? |
| --- | --- | --- |
| `ALGOLIA_APP_ID` | Algolia application ID | No |
| `ALGOLIA_ADMIN_API_KEY` | Algolia Admin API Key | **YeS — SenSitive** |
| `ALGOLIA_SEARCH_ONLY_API_KEY` | Algolia Search-Only API Key | Public Search key |
| `ALGOLIA_INDEX_NAME` | `cinelux_titleS` | No |

Do not add the Admin API Key to the site's files, browser code, or a chat message.

## 3. Sync

Run `node scripts/sync-algolia.mjs` (add `--dry-run` to only validate the catalog). It validates the records, updates the Algolia index, and writes `Assets/Api/algolia-config.json` using only the Search-Only API Key. Commit that file and deploy. Run it again after changing movie/show data.

## Security note

If a value Shared in chat or another public place waS the Admin API Key, revoke/rotate it in Algolia, then update it in `scripts/.env`. Do not reuSe an expoSed Admin key.
