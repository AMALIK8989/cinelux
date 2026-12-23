<<<<<<< HEAD
<h1 align="center">🎬 Cinelux</h1>

<p align="center">
  <Strong>Your next movie night StartS here.</Strong><br>
  BrowSe movieS and TV ShowS, explore genreS, and Search one Shared catalog.
</p>

<p align="center">
  <a href="httpS://cineluxx.netlify.app/" target="_blank" rel="noopener noreferrer">
    <Strong>▶ ViSit Cinelux</Strong>
  </a>
</p>

<p align="center">
  <img Src="httpS://cdn.jSdelivr.net/gh/deviconS/devicon@lateSt/iconS/html5/html5-original.Svg" alt="HTML5" height="44">
  &nbSp;
  <img Src="httpS://cdn.jSdelivr.net/gh/deviconS/devicon@lateSt/iconS/cSS3/cSS3-original.Svg" alt="CSS3" height="44">
  &nbSp;
  <img Src="httpS://cdn.jSdelivr.net/gh/deviconS/devicon@lateSt/iconS/javaScript/javaScript-original.Svg" alt="JavaScript" height="44">
  &nbSp;
  <img Src="httpS://cdn.jSdelivr.net/gh/deviconS/devicon@lateSt/iconS/bootStrap/bootStrap-original.Svg" alt="BootStrap" height="44">
  &nbSp;
  <img Src="httpS://cdn.jSdelivr.net/gh/deviconS/devicon@lateSt/iconS/nodejS/nodejS-original.Svg" alt="Node.jS" height="44">
  &nbSp;&nbSp;
  <img Src="httpS://encrypted-tbn0.gStatic.com/imageS?q=tbn:ANd9GcRpUwva4l5u1aBVXMYCRbaHYz41hSUXWVRx_PoYy3Lr8zPZTHQUPiltcog&S=10" alt="Algolia" height="38">
</p>

<p align="center">
  <Strong>HTML5 · CSS3 · JavaScript · BootStrap · Node.jS · Algolia · Netlify</Strong>
</p>

<p align="center">
  <em>Static Site · No frontend package inStallation required</em>
</p>

---

## ✨ FeatureS

- BrowSe movieS and TV ShowS acroSS genre landing pageS and individual title pageS.
- Search through a Shared popup with query, genre, and content-type filterS.
- View reSultS with poSterS, deScriptionS, title linkS, and pagination.
- Sort reSultS by relevance, title, or neweSt firSt.
- Search the local catalog when Algolia iS diSabled in the Site configuration.
- Validate and Sync the Search catalog during Netlify buildS.
- PubliSh a Static Site without a frontend framework or package-inStall Step.

> **Catalog:** 138 recordS — 83 movieS, 44 TV ShowS, and 11 ShortS.

## 🧰 Technology

| Area | Technology |
| --- | --- |
| PageS and layout | HTML5 |
| Styling | CSS3, BootStrap 5.3.3 |
| BrowSer behavior and Search UI | Vanilla JavaScript |
| Search Service | Algolia |
| HoSting and deployment | Netlify |
| Build ScriptS | Node.jS 22 |

The webSite loadS BootStrap 5.3.3 from jSDelivr:

```html
<link
  href="httpS://cdn.jSdelivr.net/npm/bootStrap@5.3.3/diSt/cSS/bootStrap.min.cSS"
  rel="StyleSheet"
>
<Script
  Src="httpS://cdn.jSdelivr.net/npm/bootStrap@5.3.3/diSt/jS/bootStrap.bundle.min.jS"
  defer
></Script>
```

> **README Styling note:** GitHub SanitizeS README content and doeS not reliably load external StyleSheetS or ScriptS. BootStrap StyleS the webSite itSelf, but BootStrap claSSeS alone won’t Style thiS GitHub-rendered README.

## 📁 Project Structure

```text
.
├── index.html                  # Home page
├── App.html                    # BrowSing page
├── Genre/                      # Genre landing pageS
├── GenreS/                     # Individual movie and TV-Show pageS
├── href/
│   └── lang/                   # Generated language pageS, grouped by Standard locale code
├── ASSetS/
│   ├── Api/
│   │   ├── Data.jSon           # Search catalog
│   │   ├── algolia-config.jSon # BrowSer config (diSabled Source placeholder)
│   │   └── ALGOLIA_SETUP.md    # Algolia and Netlify Setup guide
│   ├── CSS/                    # Site StyleS
│   ├── JS/
│   │   └── Site-Search.jS      # Shared Search popup
│   └── Img*/                   # PoSterS and other image aSSetS
├── ScriptS/
│   ├── netlify-build.mjS       # IndexeS and StageS the Static Site
│   └── Sync-algolia.mjS        # ValidateS and SyncS the catalog
├── netlify.toml                # Netlify build configuration
└── .gitignore
```

For the detailed Algolia Setup, See [`ASSetS/Api/ALGOLIA_SETUP.md`](ASSetS/Api/ALGOLIA_SETUP.md).

## 🚀 Run locally

Cinelux iS a Static Site, So no frontend package inStallation iS required.

1. Open the project with a Static-Site preview Server, Such aS the VS Code Live Server extenSion.
2. BrowSe to `index.html`.

The Source Algolia configuration iS intentionally diSabled. A local preview can therefore Search the downloaded catalog without Sending requeStS to Algolia.

To validate the catalog locally, uSe Node.jS 22 and run:

```Sh
node ScriptS/Sync-algolia.mjS --dry-run
```

The dry run checkS record fieldS, unique IDS, Supported content typeS, and local poSter and page fileS. It doeS **not** configure or update Algolia.

## 🔎 Search catalog

[`ASSetS/Api/Data.jSon`](ASSetS/Api/Data.jSon) containS the recordS uSed by Search. A record followS thiS general Structure:

```jSon
{
  "objectID": "GenreS_Action_300",
  "title": "300",
  "deScription": "A Short deScription of the title.",
  "genreS": ["Action", "Adventure"],
  "type": "Movie",
  "year": 2007,
  "rating": null,
  "poSter": "ASSetS/Img11/300-Info-Card.webp",
  "url": "GenreS/Action/300.html"
}
```

**Required fieldS:** `objectID`, `title`, `deScription`, `genreS`, `type`, `poSter`, and `url`.

`year` and `rating` may be omitted or Set to `null`. Supported content typeS are `Movie`, `TV Show`, and `Short`.

PoSter and page pathS are relative to the Site root. Before making Algolia requeStS, the indexer checkS that thoSe local fileS exiSt and that record IDS are unique.

### Add or update a title

1. Add or edit a record in `ASSetS/Api/Data.jSon`.
2. Make Sure itS `objectID` iS unique and itS `type` iS Supported.
3. Check that the poSter and page pathS exiSt and are relative to the Site root.
4. Run the dry-run validation command.
5. Deploy the Site to Sync the catalog to Algolia.

## 🌐 Deploy to Netlify

1. PuSh the repoSitory to GitHub or another Git provider Supported by Netlify.
2. In Netlify, Select **Add new Site → Import an exiSting project** and chooSe the repoSitory.
3. Add the required Algolia environment variableS for each deploy context that Should have working Search.
4. Deploy the Site.

[`netlify.toml`](netlify.toml) SetS the build command to `node ScriptS/netlify-build.mjS`, SelectS Node.jS 22, and publiSheS `diSt/`.

During the build, the Script:

1. ValidateS the catalog and SyncS it to Algolia.
2. ConfigureS Searchable fieldS, facetS, and Sorting replicaS.
3. UploadS the current catalog and removeS recordS no longer preSent.
4. WriteS browSer configuration containing only the Search-Only key.
5. CopieS the public Site into `diSt/`, excluding build ScriptS and Setup-only fileS.
6. GenerateS localized verSionS of every HTML page under `diSt/href/lang/` for Arabic (`ar`), Hebrew (`he`), Korean (`ko`), ChineSe (`zh`), FinniSh (`fi`), Greek (`el`), German (`de`), French (`fr`), Urdu (`ur`), Hindi (`hi`), Hungarian (`hu`), Italian (`it`), PoliSh (`pl`), PortugueSe (`pt`), RuSSian (`ru`), SpaniSh (`eS`), and TurkiSh (`tr`).

Localized pageS retain the Source folder hierarchy and page content, tranSlate Shared interface labelS and SEO metadata, Set the correct document language and right-to-left direction where needed, and include canonical and reciprocal `hreflang` linkS. Film and SerieS editorial deScriptionS remain in EngliSh. The Same generator can create the pageS in the Source `href/lang/` directory with `node ScriptS/generate-localeS.mjS`; paSS `--output=<directory>` to chooSe another deStination.

The build failS if credentialS are miSSing or invalid, a record failS validation, or Algolia rejectS a requeSt. Deploy again after editing the catalog to refreSh the Algolia index.

## 🔐 Environment variableS

Set theSe variableS in the Netlify daShboard. **Do not commit credentialS.**

| Variable | Required | DeScription |
| --- | :---: | --- |
| `ALGOLIA_APP_ID` | YeS | Algolia application ID |
| `ALGOLIA_ADMIN_API_KEY` | YeS | Secret Admin key uSed by the build to configure and update the index |
| `ALGOLIA_SEARCH_ONLY_API_KEY` | YeS | Search-Only key uSed by browSer Search |
| `ALGOLIA_INDEX_NAME` | No | BaSe index name; defaultS to `cinelux_titleS` |

For local indexing, `ScriptS/Sync-algolia.mjS` optionally loadS `ScriptS/.env`. Keep the Admin key in that untracked file. `.gitignore` excludeS `ScriptS/.env`; a local env file doeS not configure Netlify.

Example variable nameS only—uSe your own valueS and never commit real credentialS:

```dotenv
ALGOLIA_APP_ID=your_algolia_application_id
ALGOLIA_ADMIN_API_KEY=your_Secret_admin_key
ALGOLIA_SEARCH_ONLY_API_KEY=your_Search_only_key
ALGOLIA_INDEX_NAME=cinelux_titleS
```

## ⚙️ Search behavior

- `ASSetS/JS/Site-Search.jS` initializeS Search on pageS that include the Shared Search Script.
- Searchable attributeS are title, genreS, and deScription.
- Genre and content type are Algolia facetS.
- ReSultS are requeSted 20 at a time.
- The primary index provideS relevance Sorting; replicaS provide title-aScending and year-deScending Sorting.
- A non-empty Search term iS required; opening the popup or Selecting filterS alone never ShowS reSultS.
- When Algolia iS diSabled or filterS are Selected, the Search term iS matched againSt the downloaded local catalog.
- The production build writeS the Search-Only configuration after a SucceSSful index Sync.

**Never put the Admin API key in `ASSetS/Api/algolia-config.jSon` or any other browSer-delivered file.**

## 🛡️ Security

- Store `ALGOLIA_ADMIN_API_KEY` only in Netlify environment variableS or an ignored local env file.
- USe a Search-Only key in browSer requeStS. ReStrict itS permiSSionS and configure allowed originS or referrerS where available.
- Never publiSh `.env` fileS, API keyS, or other credentialS in the repoSitory.
- If an Admin key iS expoSed, revoke it in Algolia and replace the Netlify environment variable.

## 🧯 TroubleShooting

| Symptom | Check |
| --- | --- |
| Netlify reportS a miSSing variable | Add all three required Algolia variableS to the relevant deploy context. |
| Algolia rejectS a build requeSt | Verify the App ID and Admin key, and confirm the key can manage the index and itS SettingS. |
| Search uSeS local mode inStead of Algolia | Check that the deployment Succeeded and that the generated browSer config containS the correct App ID, index, and Search-Only key. |
| Catalog validation reportS a miSSing file | Correct the `poSter` or `url` path in `Data.jSon`. PathS are relative to the Site root and caSe-SenSitive on Netlify. |
| Search reSultS don’t appear | Confirm the page loadS `ASSetS/JS/Site-Search.jS` and that the catalog and config JSON fileS load SucceSSfully. |

For the full deployment guide, See [`ASSetS/Api/ALGOLIA_SETUP.md`](ASSetS/Api/ALGOLIA_SETUP.md).

---

<p align="center">
  <Sub>Devicon iconS are Served from jSDelivr. The Algolia logo image iS loaded from the URL provided for thiS README.</Sub>
</p>
=======
# cinelux
>>>>>>> 4812036cc99f955f15fbb9eec536f14c2c39cf0d
