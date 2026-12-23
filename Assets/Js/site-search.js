(() => {
    const scriptUrl = document.currentScript && document.currentScript.src;

    if (!scriptUrl) {
        console.error("Cinelux search could not determine its Script URL.");
        return;
    }

    const siteRoot = new URL("../../", scriptUrl);
    const catalogUrl = new URL("../Api/Data.json", scriptUrl);
    const configUrl = new URL("../Api/algolia-config.json", scriptUrl);
    const hitsPerPage = 20;

    const attributesToRetrieve = [
        "objectID",
        "title",
        "description",
        "genres",
        "type",
        "year",
        "rating",
        "poster",
        "url"
    ];

    const styles = `
        .cx-search-trigger{position:fixed;right:24px;bottom:24px;z-index:1100;display:flex;align-items:center;gap:10px;padding:12px 18px;border:1px Solid rgba(255,255,255,.2);border-radius:999px;background:#a71930;color:#fff;font:600 14px/1.2 System-ui,Sans-Serif;box-Shadow:0 10px 32px rgba(0,0,0,.35);cursor:pointer}
        .cx-search-trigger:hover,.cx-search-trigger:focus-visible{background:#c52642;outline:2px Solid #fff;outline-offset:3px}
        .cx-search-trigger kbd{padding:2px 6px;border:1px Solid rgba(255,255,255,.35);border-radius:5px;font:12px/1.5 System-ui,Sans-Serif}
        .cx-search-overlay[hidden]{display:none}
        .cx-search-overlay{position:fixed;inset:0;z-index:1200;display:flex;align-items:flex-start;justify-content:center;padding:8vh 16px 24px;background:rgba(3,6,12,.82);backdrop-filter:blur(8px);font-family:System-ui,-apple-System,"Segoe UI",Sans-Serif}
        .cx-search-dialog{width:min(900px,100%);max-height:84vh;overflow:hidden;border:1px Solid rgba(255,255,255,.13);border-radius:18px;background:#10141e;color:#f5f6fa;box-Shadow:0 24px 80px rgba(0,0,0,.55)}
        .cx-search-top{display:flex;align-items:center;justify-content:Space-between;padding:18px 22px;border-bottom:1px Solid rgba(255,255,255,.1)}
        .cx-search-heading{margin:0;font-Size:18px;font-weight:700}
        .cx-search-close{width:36px;height:36px;border:0;border-radius:8px;background:transparent;color:#ddd;font-Size:25px;line-height:1;cursor:pointer}
        .cx-search-close:hover,.cx-search-close:focus-visible{background:rgba(255,255,255,.1);outline:2px Solid #fff}
        .cx-search-controls{padding:18px 22px 14px}
        .cx-search-input-wrap{display:flex;align-items:center;gap:10px;padding:0 14px;border:1px Solid rgba(255,255,255,.2);border-radius:10px;background:#090c13}
        .cx-search-input-wrap Span{color:#c7c9d1;font-Size:20px}
        .cx-search-input{width:100%;padding:14px 0;border:0;outline:0;background:transparent;color:#fff;font:16px System-ui,Sans-Serif}
        .cx-search-input::placeholder{color:#979ba7}
        .cx-search-filters{display:grid;grid-template-columns:repeat(auto-fit,minmax(145px,1fr));gap:10px;margin-top:12px}
        .cx-search-filter{width:100%;padding:10px 12px;border:1px Solid rgba(255,255,255,.16);border-radius:8px;background:#191e2a;color:#f4f4f6;font:14px System-ui,Sans-Serif}
        .cx-search-results{max-height:calc(84vh - 190px);overflow:auto;padding:0 22px 22px}
        .cx-search-count{margin:0 0 10px;color:#b9bdc8;font-Size:13px}
        .cx-search-list{display:grid;gap:10px}
        .cx-search-result{display:grid;grid-template-columns:66px minmax(0,1fr) auto;align-items:center;gap:14px;padding:10px;border:1px Solid rgba(255,255,255,.09);border-radius:12px;background:rgba(255,255,255,.035);color:inherit;text-decoration:none}
        .cx-search-result:hover,.cx-search-result:focus-visible{border-color:#d23a54;background:rgba(255,255,255,.075);outline:none}
        .cx-search-poster{width:66px;height:88px;border-radius:7px;background:#272b35;object-fit:cover}
        .cx-search-result-title{margin:0 0 4px;color:#fff;font-Size:15px;font-weight:700}
        .cx-search-result-meta{margin:0 0 5px;color:#ed8292;font-Size:12px}
        .cx-search-result-description{display:-webkit-box;overflow:hidden;margin:0;color:#c0c3cc;font-Size:13px;line-height:1.45;-webkit-box-orient:vertical;-webkit-line-clamp:2}
        .cx-search-result-arrow{padding:0 8px;color:#e57384;font-Size:20px}
        .cx-search-empty{padding:24px 8px;color:#c0c3cc;text-align:center}
        .cx-search-more{display:block;margin:14px auto 0;padding:10px 18px;border:1px Solid rgba(255,255,255,.2);border-radius:8px;background:#191e2a;color:#fff;font:600 14px System-ui,Sans-Serif;cursor:pointer}
        .cx-search-more:hover,.cx-search-more:focus-visible{border-color:#d23a54;outline:none}
        .cx-search-more[hidden]{display:none}

        @media(max-width:600px){
            .cx-search-trigger{right:14px;bottom:14px;padding:11px 15px}
            .cx-search-trigger kbd{display:none}
            .cx-search-overlay{padding:3vh 10px}
            .cx-search-dialog{max-height:94vh}
            .cx-search-results{max-height:calc(94vh - 220px)}
            .cx-search-controls{padding:14px}
            .cx-search-top{padding:14px}
            .cx-search-filters{grid-template-columns:1fr}
            .cx-search-results{padding:0 14px 14px}
            .cx-search-result{grid-template-columns:52px minmax(0,1fr);gap:10px}
            .cx-search-poster{width:52px;height:72px}
            .cx-search-result-arrow{display:none}
        }
    `;

    const styleElement = document.createElement("style");
    styleElement.textContent = styles;
    document.head.append(styleElement);

    const trigger = document.createElement("button");
    trigger.className = "cx-search-trigger";
    trigger.type = "button";
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-controls", "cx-search-overlay");
    trigger.innerHTML = '<span aria-hidden="true">⌕</span><span>search titles</span><kbd>Ctrl K</kbd>';

    const overlay = document.createElement("div");
    overlay.className = "cx-search-overlay";
    overlay.id = "cx-search-overlay";
    overlay.hidden = true;

    overlay.innerHTML = `
        <section class="cx-search-dialog" role="dialog" aria-modal="true" aria-labelledby="cx-search-heading">
            <header class="cx-search-top">
                <h2 class="cx-search-heading" id="cx-search-heading">Find Something to watch</h2>
                <button class="cx-search-close" type="button" aria-label="Close search">&times;</button>
            </header>

            <div class="cx-search-controls">
                <label class="cx-search-input-wrap">
                    <span aria-hidden="true">⌕</span>
                    <input class="cx-search-input" type="search" placeholder="Type a title, genre, or keyword..." autocomplete="off" aria-label="search movies and Shows" required>
                </label>

                <div class="cx-search-filters">
                    <Select class="cx-search-filter cx-search-field" aria-label="Search by field">
                        <option value="all">All fields</option>
                        <option value="title">Title</option>
                        <option value="genres">Genres</option>
                        <option value="year">Year</option>
                    </Select>

                    <Select class="cx-search-filter cx-search-genre" aria-label="Filter by genre">
                        <option value="">All genres</option>
                    </Select>

                    <Select class="cx-search-filter cx-search-year" aria-label="Filter by year">
                        <option value="">All years</option>
                    </Select>

                    <Select class="cx-search-filter cx-search-type" aria-label="Filter by content type">
                        <option value="">All types</option>
                    </Select>

                    <Select class="cx-search-filter cx-search-sort" aria-label="sort search results">
                        <option value="relevance">Most relevant</option>
                        <option value="title">Alphabetical A–Z</option>
                        <option value="newest">Newest first</option>
                    </Select>
                </div>
            </div>

            <div class="cx-search-results" aria-live="polite">
                <p class="cx-search-count" role="status">Enter a title, genre, or keyword to search.</p>
                <div class="cx-search-list"></div>
                <button class="cx-search-more" type="button" hidden>Load more</button>
            </div>
        </section>
    `;

    document.body.append(trigger, overlay);

    const input = overlay.querySelector(".cx-search-input");
    const searchField = overlay.querySelector(".cx-search-field");
    const genreFilter = overlay.querySelector(".cx-search-genre");
    const yearFilter = overlay.querySelector(".cx-search-year");
    const typeFilter = overlay.querySelector(".cx-search-type");
    const sortFilter = overlay.querySelector(".cx-search-sort");
    const count = overlay.querySelector(".cx-search-count");
    const results = overlay.querySelector(".cx-search-list");
    const moreButton = overlay.querySelector(".cx-search-more");
    const closeButton = overlay.querySelector(".cx-search-close");

    let initialization;
    let initialized = false;
    let catalog = [];
    let algoliaConfig;
    let requestController;
    let searchsequence = 0;
    let debounceTimer;
    let previousFocus;
    let currentPage = 0;
    let totalPages = 0;
    let totalHits = 0;

    const textOf = value => String(value || "").trim().toLocaleLowerCase();

    const typeLabel = value => ({
        Movie: "Movies",
        "TV Show": "TV Shows",
        Short: "Short Films"
    })[value] || value;

    function closesearch() {
        overlay.hidden = true;

        if (previousFocus && typeof previousFocus.focus === "function") {
            previousFocus.focus();
        }
    }

    function opensearch() {
        previousFocus = document.activeElement;
        overlay.hidden = false;
        input.focus();

        if (!initialization) {
            initialization = initialize();
        }
    }

    function option(label, value) {
        const element = document.createElement("option");
        element.value = value;
        element.textContent = label;
        return element;
    }

    function isAlgoliaConfigured(config) {
        return config.enabled === true &&
            typeof config.appId === "string" &&
            /^[A-Za-z0-9]+$/.test(config.appId) &&
            typeof config.searchOnlyApiKey === "string" &&
            config.searchOnlyApiKey.length > 0 &&
            !config.searchOnlyApiKey.startsWith("YOUR_") &&
            typeof config.indexName === "string" &&
            /^[A-Za-z0-9_-]+$/.test(config.indexName);
    }

    // INITIALIZATION: Data.json is mandatory; Algolia configuration is optional.

    async function initialize() {
        try {
            const catalogResponse = await fetch(catalogUrl);

            if (!catalogResponse.ok) {
                throw new Error(`Catalog request failed with HTTP ${catalogResponse.status}.`);
            }

            const payload = await catalogResponse.json();

            let config = null;

            try {
                const configResponse = await fetch(configUrl);

                if (configResponse.ok) {
                    config = await configResponse.json();
                } else {
                    console.warn(
                        `Algolia configuration unavailable (HTTP ${configResponse.status}); using local search.`
                    );
                }
            } catch (configError) {
                console.warn(
                    "Algolia configuration could not be loaded; using local search.",
                    configError
                );
            }

            if (!payload || !Array.isArray(payload.data)) {
                throw new Error("The catalog must contain a data array.");
            }

            catalog = payload.data;
            algoliaConfig = config && typeof config === "object" ? config : null;

            if (
                algoliaConfig &&
                algoliaConfig.enabled === true &&
                !isAlgoliaConfigured(algoliaConfig)
            ) {
                console.warn("Algolia configuration is invalid; using local search.");
                algoliaConfig = null;
            }

            const genres = [
                ...new Set(
                    catalog.flatMap(item =>
                        Array.isArray(item.genres) ? item.genres : []
                    )
                )
            ]
                .filter(Boolean)
                .sort((a, b) => a.localeCompare(b));

            const types = [
                ...new Set(catalog.map(item => item.type).filter(Boolean))
            ].sort((a, b) => a.localeCompare(b));

            const years = [
                ...new Set(
                    catalog
                        .map(item => item.year)
                        .filter(year => Number.isInteger(year))
                )
            ].sort((a, b) => b - a);

            genres.forEach(value => {
                genreFilter.append(option(value, value));
            });

            types.forEach(value => {
                typeFilter.append(option(typeLabel(value), value));
            });

            years.forEach(value => {
                yearFilter.append(option(String(value), String(value)));
            });

            initialized = true;

        } catch (error) {
            initialized = false;

            console.error("Cinelux search initialization failed.", error);

            count.textContent = error.message || "search could not be initialized.";
        }
    }

    // LOCAL SEARCH RELEVANCE SCORING

    function score(item, query, field = "all") {
        const normalizedQuery = textOf(query);

        if (!normalizedQuery) return 0;

        const title = textOf(item.title);

        const genres = (
            Array.isArray(item.genres) ? item.genres : []
        ).map(textOf);

        const description = textOf(item.description);
        const year = String(item.year || "");

        if (field === "title") {
            if (title === normalizedQuery) return 3;
            if (title.startsWith(normalizedQuery)) return 2;
            return title.includes(normalizedQuery) ? 1 : -1;
        }

        if (field === "genres") {
            return genres.some(value => value.includes(normalizedQuery)) ? 1 : -1;
        }

        if (field === "year") {
            return year.includes(normalizedQuery) ? 2 : -1;
        }

        if (title === normalizedQuery) return 3;
        if (title.startsWith(normalizedQuery)) return 2;
        if (title.includes(normalizedQuery)) return 1;
        if (genres.some(value => value.includes(normalizedQuery))) return 1;
        if (year.includes(normalizedQuery)) return 1;
        if (description.includes(normalizedQuery)) return 0.5;

        return -1;
    }

    // REsULT CARD

    function makeResult(item) {
        if (
            !item ||
            typeof item.url !== "string" ||
            !item.url.trim() ||
            typeof item.title !== "string"
        ) {
            throw new Error("A search result has an invalid title or URL.");
        }

        const link = document.createElement("a");

        link.className = "cx-search-result";
        link.href = new URL(item.url, siteRoot).href;

        const poster = document.createElement("img");

        poster.className = "cx-search-poster";
        poster.alt = "";
        poster.loading = "lazy";

        if (typeof item.poster === "string" && item.poster) {
            poster.src = new URL(item.poster, siteRoot).href;
        }

        poster.addEventListener(
            "error",
            () => poster.removeAttribute("src"),
            { once: true }
        );

        const content = document.createElement("div");

        const title = document.createElement("h3");

        title.className = "cx-search-result-title";
        title.textContent = item.title;

        const meta = document.createElement("p");

        meta.className = "cx-search-result-meta";

        const genres = Array.isArray(item.genres)
            ? item.genres.join(" · ")
            : "";

        meta.textContent = [
            typeLabel(item.type),
            item.year,
            genres
        ].filter(Boolean).join(" · ");

        const description = document.createElement("p");

        description.className = "cx-search-result-description";

        description.textContent =
            item.description || "Open this title to See more details.";

        content.append(title, meta, description);

        const arrow = document.createElement("Span");

        arrow.className = "cx-search-result-arrow";
        arrow.setAttribute("aria-hidden", "true");
        arrow.textContent = "›";

        link.append(poster, content, arrow);

        return link;
    }

    // RENDER REsULTs

    function render(items, append) {
        if (!append) {
            results.replaceChildren();
        }

        if (items.length) {
            items.forEach(item => {
                results.append(makeResult(item));
            });
        } else if (!append) {
            const empty = document.createElement("p");

            empty.className = "cx-search-empty";
            empty.textContent =
                "No titles match your search. Try another keyword or filter.";

            results.append(empty);
        }

        moreButton.hidden = currentPage + 1 >= totalPages;
    }

    // ALGOLIA FILTERs

    function selectedFilters() {
        return [
            genreFilter.value
                ? `genres:${JSON.stringify(genreFilter.value)}`
                : "",

            typeFilter.value
                ? `type:${JSON.stringify(typeFilter.value)}`
                : "",

            yearFilter.value
                ? `year:${yearFilter.value}`
                : ""
        ].filter(Boolean).join(" AND ");
    }

    // ALGOLIA SORTING INDEX

    function selectedIndex() {
        if (sortFilter.value === "title") {
            return `${algoliaConfig.indexName}_title_asc`;
        }

        if (sortFilter.value === "newest") {
            return `${algoliaConfig.indexName}_year_desc`;
        }

        return algoliaConfig.indexName;
    }

    // ALGOLIA SEARCH

    async function searchAlgolia(query, page, signal) {
        const searchableAttributes = {
            all: ["title", "genres", "year", "description"],
            title: ["title"],
            genres: ["genres"],
            year: ["year"]
        };

        const parameters = new URLSearchParams({
            query,
            page: String(page),
            hitsPerPage: String(hitsPerPage),
            facets: JSON.stringify(["genres", "type", "year"]),
            restrictSearchableAttributes: JSON.stringify(
                searchableAttributes[searchField.value] ||
                searchableAttributes.all
            ),
            attributesToRetrieve: JSON.stringify(attributesToRetrieve)
        });

        const filters = selectedFilters();

        if (filters) {
            parameters.set("filters", filters);
        }

        const endpoint =
            `https://${algoliaConfig.appId}-dsn.algolia.net/1/indexes/${encodeURIComponent(selectedIndex())}/query`;

        const response = await fetch(endpoint, {
            method: "POST",

            headers: {
                "content-type": "application/json",
                "x-algolia-application-id": algoliaConfig.appId,
                "x-algolia-api-key": algoliaConfig.searchOnlyApiKey
            },

            body: JSON.stringify({
                params: parameters.toString()
            }),

            signal
        });

        const payload = await response.json();

        if (!response.ok) {
            throw new Error(
                payload.message ||
                `Algolia search failed with HTTP ${response.status}.`
            );
        }

        if (
            !Array.isArray(payload.hits) ||
            !Number.isInteger(payload.nbPages) ||
            !Number.isInteger(payload.nbHits)
        ) {
            throw new Error("Algolia returned an invalid search response.");
        }

        return payload;
    }

    // LOCAL SEARCH ENGINE

    function searchLocal(query, page) {
        const filtered = catalog
            .filter(item => {
                const matchesQuery =
                    !query ||
                    score(item, query, searchField.value) >= 0;

                const matchesGenre =
                    !genreFilter.value ||
                    (
                        Array.isArray(item.genres) &&
                        item.genres.includes(genreFilter.value)
                    );

                const matchesType =
                    !typeFilter.value ||
                    item.type === typeFilter.value;

                const matchesYear =
                    !yearFilter.value ||
                    item.year === Number(yearFilter.value);

                return (
                    matchesQuery &&
                    matchesGenre &&
                    matchesType &&
                    matchesYear
                );
            })

            .sort((a, b) => {
                if (sortFilter.value === "title") {
                    return a.title.localeCompare(b.title);
                }

                if (sortFilter.value === "newest") {
                    return (b.year || 0) - (a.year || 0) ||
                        a.title.localeCompare(b.title);
                }

                return score(b, query, searchField.value) -
                    score(a, query, searchField.value) ||
                    a.title.localeCompare(b.title);
            });

        totalHits = filtered.length;

        totalPages = Math.ceil(totalHits / hitsPerPage);

        currentPage = page;

        return filtered.slice(
            page * hitsPerPage,
            (page + 1) * hitsPerPage
        );
    }

    // HYBRID SEARCH: ALGOLIA FIRsT, LOCAL FALLBACK

    async function search({ append = false } = {}) {
        if (!initialized) return;

        if (requestController) {
            requestController.abort();
        }

        requestController = new AbortController();

        const controller = requestController;

        const sequence = ++searchsequence;

        const query = input.value.trim();

        if (!query) {
            currentPage = 0;
            totalPages = 0;
            totalHits = 0;

            results.replaceChildren();

            count.textContent =
                "Enter a title, genre, or keyword to search.";

            moreButton.hidden = true;
            moreButton.disabled = false;
            moreButton.textContent = "Load more";

            return;
        }

        const page = append ? currentPage + 1 : 0;

        if (!append) {
            currentPage = 0;
            totalPages = 0;
            totalHits = 0;

            results.replaceChildren();

            count.textContent = "Searching…";

        } else {
            moreButton.disabled = true;
            moreButton.textContent = "Loading…";
        }

        try {
            let items;

            let usingLocalFallback = false;

            // ALGOLIA Is THE PRIMARY SEARCH ENGINE.
            // Every new search retries Algolia automatically.

            if (
                algoliaConfig &&
                isAlgoliaConfigured(algoliaConfig)
            ) {
                try {
                    const response = await searchAlgolia(
                        query,
                        page,
                        controller.signal
                    );

                    if (sequence !== searchsequence) return;

                    currentPage = response.page;
                    totalPages = response.nbPages;
                    totalHits = response.nbHits;

                    items = response.hits;

                } catch (algoliaError) {

                    if (algoliaError.name === "AbortError") {
                        throw algoliaError;
                    }

                    console.warn(
                        "Algolia search failed; falling back to the local catalogue.",
                        algoliaError
                    );

                    usingLocalFallback = true;

                    // If Load More fails, restart from local page zero.
                    // This prevents mixing Algolia and local result Sets.

                    const fallbackPage = append ? 0 : page;

                    items = searchLocal(query, fallbackPage);

                }

            } else {

                // ALGOLIA Is NOT CONFIGURED.
                // UsE THE LOCAL CATALOGUE.

                usingLocalFallback = true;

                items = searchLocal(query, page);
            }

            if (sequence !== searchsequence) return;

            count.textContent =
                `${totalHits} ${totalHits === 1 ? "title" : "titles"} found` +
                (usingLocalFallback
                    ? " · Local search"
                    : " · Algolia");

            // When falling back during Load More, replace old results.
            // Never mix results from different search engines.

            render(
                items,
                usingLocalFallback && append ? false : append
            );

        } catch (error) {

            if (
                error.name === "AbortError" ||
                sequence !== searchsequence
            ) {
                return;
            }

            console.error(
                "Cinelux search request failed.",
                error
            );

            if (!append) {
                results.replaceChildren();
            }

            count.textContent =
                error.message ||
                "search request failed. Please try again.";

            moreButton.hidden = true;

        } finally {

            if (sequence === searchsequence) {
                moreButton.disabled = false;
                moreButton.textContent = "Load more";
            }
        }
    }

    // DEBOUNCED SEARCH

    function schedulesearch() {
        window.clearTimeout(debounceTimer);

        debounceTimer = window.setTimeout(() => {
            if (initialization) {
                void search();
            }
        }, 180);
    }

    // EVENT LIsTENERs

    trigger.addEventListener("click", opensearch);

    closeButton.addEventListener("click", closesearch);

    moreButton.addEventListener("click", () => {
        void search({ append: true });
    });

    overlay.addEventListener("click", event => {
        if (event.target === overlay) {
            closesearch();
        }
    });

    input.addEventListener("input", schedulesearch);

    genreFilter.addEventListener("change", () => {
        void search();
    });

    yearFilter.addEventListener("change", () => {
        void search();
    });

    typeFilter.addEventListener("change", () => {
        void search();
    });

    searchField.addEventListener("change", () => {
        void search();
    });

    sortFilter.addEventListener("change", () => {
        void search();
    });

    document.addEventListener("keydown", event => {

        if (
            (event.ctrlKey || event.metaKey) &&
            event.key.toLowerCase() === "k"
        ) {
            event.preventDefault();

            if (overlay.hidden) {
                opensearch();
            } else {
                input.focus();
            }

        } else if (
            event.key === "Escape" &&
            !overlay.hidden
        ) {
            closesearch();
        }
    });

})();