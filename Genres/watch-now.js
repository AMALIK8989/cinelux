(() => {
    if (window.__cineluxWatchNowInitialized) return;
    window.__cineluxWatchNowInitialized = true;

    const scriptUrl = new URL(document.currentScript.src, document.baseURI);
    const playerUrl = new URL("../player.html", scriptUrl);
    const pageUrl = new URL(window.location.href);
    const pageDirectory = pageUrl.pathname.split("/").filter(Boolean).slice(0, -1);
    const playerPath = playerUrl.pathname.split("/").filter(Boolean);

    let sharedSegments = 0;
    while (
        sharedSegments < pageDirectory.length &&
        sharedSegments < playerPath.length &&
        pageDirectory[sharedSegments] === playerPath[sharedSegments]
    ) {
        sharedSegments += 1;
    }

    const PLAYER_PATH =
        `${"../".repeat(pageDirectory.length - sharedSegments)}` +
        playerPath.slice(sharedSegments).join("/");

    document.addEventListener("click", event => {
        if (!(event.target instanceof Element)) return;

        const button = event.target.closest(".watch-now");
        if (!button) return;

        event.preventDefault();

        const source = button.dataset.src || "";
        const configuredSlug = button.dataset.watchSrc || source;
        const slug = (() => {
            if (!configuredSlug) return "";
            try {
                return new URL(configuredSlug, document.baseURI).pathname.split("/").filter(Boolean).pop() || configuredSlug;
            } catch (_) {
                return configuredSlug;
            }
        })();
        if (!slug) {
            console.warn("Missing Abyss Player slug:", button);
            return;
        }

        const watchOnPage = window.confirm(
            "How do you want to watch this episode?\n\n" +
            "OK = Watch on this page\n" +
            "Cancel = Open in Player.html"
        );

        if (!watchOnPage) {
            window.location.href = `${PLAYER_PATH}?v=${encodeURIComponent(slug)}`;
            return;
        }

        const pageSource = source || (
            slug.startsWith("http")
                ? slug
                : `https://player.abyssplayer.com/${slug}`
        );
        const iframe = document.querySelector("#show-episode, iframe");

        if (iframe) {
            iframe.classList.add("opacity-50");
            iframe.src = "";

            window.setTimeout(() => {
                iframe.src = pageSource;
                iframe.classList.remove("opacity-50");
                iframe.scrollIntoView({ behavior: "smooth", block: "start" });
            }, 100);
        }

        const season = button.closest(".cx-episode-season");
        if (season) {
            season.querySelectorAll(".cx-ep-btn").forEach(ep => ep.classList.remove("active"));
            button.classList.add("active");
        }
    });
})();
