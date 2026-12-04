import { mkdir, readdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { locales } from "./locales.mjs";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const siteOrigin = "https://cineluxx.netlify.app";
const localeDirectory = "href/lang";
const skippedDirectories = new set([".git", ".kilo", ".netlify", ".vscode", "dist", "href", "node_modules", "scripts"]);

function decodeHtml(value) {
    return value
        .replace(/&amp;/gi, "&")
        .replace(/&quot;/gi, "\"")
        .replace(/&#0*39;|&apos;/gi, "'")
        .replace(/&lt;/gi, "<")
        .replace(/&gt;/gi, ">")
        .replace(/&nbsp;/gi, " ")
        .replace(/&ndash;/gi, "–")
        .replace(/&mdash;/gi, "—");
}

function escapeHtml(value) {
    return value
        .replace(/&/g, "&amp;")
        .replace(/"/g, "&quot;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
}

function encodePath(value) {
    return value.split("/").map(encodeURIComponent).join("/");
}

function sitePath(relativePath) {
    return relativePath === "index.html" ? "/" : `/${encodePath(relativePath)}`;
}

function localePath(relativePath, code) {
    return `/${localeDirectory}/${code}/${encodePath(relativePath)}`;
}

function canonicalPath(relativePath, code) {
    return relativePath === "index.html" ? `/${localeDirectory}/${code}/` : localePath(relativePath, code);
}

function parseAttributes(tag) {
    const attributes = {};
    const attributePattern = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g;
    let match;
    while ((match = attributePattern.exec(tag))) {
        attributes[match[1].toLowerCase()] = match[2] ?? match[3] ?? match[4] ?? "";
    }
    return attributes;
}

function replaceAttribute(tag, name, value) {
    const escaped = escapeHtml(value);
    const attributePattern = new RegExp(`(\\b${name}\\s*=\\s*)(?:"[^"]*"|'[^']*'|[^\\s>]+)`, "i");
    if (attributePattern.test(tag)) {
        return tag.replace(attributePattern, (_match, prefix) => `${prefix}"${escaped}"`);
    }
    return tag.replace(/\s*\/?>$/, end => ` ${name}="${escaped}"${end.trimstart()}`);
}

function updateMeta(html, identity, value) {
    let found = false;
    html = html.replace(/<meta\b[^>]*>/gi, tag => {
        const attributes = parseAttributes(tag);
        if (attributes.name?.toLowerCase() !== identity && attributes.property?.toLowerCase() !== identity) {
            return tag;
        }
        found = true;
        return replaceAttribute(tag, "content", value);
    });
    if (!found) {
        const attribute = identity.startsWith("og:") ? "property" : "name";
        html = html.replace(/<\/head\s*>/i,
            `<meta ${attribute}="${identity}" content="${escapeHtml(value)}">\n</head>`);
    }
    return html;
}

function updateCanonicalAndAlternates(html, relativePath, locale) {
    const alternates = [
        `<link rel="alternate" hreflang="en" href="${siteOrigin}${sitePath(relativePath)}">`,
        ...Object.keys(locales).map(code =>
            `<link rel="alternate" hreflang="${code}" href="${siteOrigin}${canonicalPath(relativePath, code)}">`
        ),
        `<link rel="alternate" hreflang="x-default" href="${siteOrigin}${sitePath(relativePath)}">`
    ];
    let canonicalFound = false;
    html = html.replace(/<link\b[^>]*>/gi, tag => {
        const attributes = parseAttributes(tag);
        if (attributes.rel?.toLowerCase().split(/\s+/).includes("alternate")) {
            return "";
        }
        if (attributes.rel?.toLowerCase().split(/\s+/).includes("canonical")) {
            if (canonicalFound) return "";
            canonicalFound = true;
            return replaceAttribute(tag, "href", `${siteOrigin}${canonicalPath(relativePath, locale.code)}`);
        }
        return tag;
    });
    if (!canonicalFound) {
        html = html.replace(/<\/head\s*>/i,
            `<link rel="canonical" href="${siteOrigin}${canonicalPath(relativePath, locale.code)}">\n</head>`);
    }
    return html.replace(/<\/head\s*>/i, `${alternates.join("\n")}\n</head>`);
}

function translateUi(html, labels) {
    const tokens = /<!--[\s\S]*?-->|<script\b[\s\S]*?<\/script\s*>|<style\b[\s\S]*?<\/style\s*>|<[^>]+>|[^<]+/gi;
    html = html.replace(tokens, part => {
        if (part.startsWith("<")) return part;
        const trimmed = part.trim();
        const translated = labels[decodeHtml(trimmed)];
        return translated ? part.replace(trimmed, translated) : part;
    });

    return html.replace(/<[^>]+>/g, tag => {
        let updated = tag;
        for (const name of ["alt", "aria-label", "placeholder", "title"]) {
            const attributes = parseAttributes(updated);
            const original = attributes[name];
            const translated = original && labels[decodeHtml(original.trim())];
            if (translated) updated = replaceAttribute(updated, name, translated);
        }
        return updated;
    });
}

function translateLanguageAttribute(html, locale) {
    return html.replace(/<html\b[^>]*>/i, tag => {
        let updated = replaceAttribute(tag, "lang", locale.code);
        updated = updated.replace(/\s+dir\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/i, "");
        return replaceAttribute(updated, "dir", locale.dir);
    });
}

function translateseo(html, relativePath, locale, sourceTitle) {
    const pageTitle = sourceTitle.split(/\s+\|\s+/)[0].split(/\s+[—–]\s+/)[0].trim() || "Cinelux";
    const localizedTitle = `${pageTitle} | ${locale.titlesuffix}`;
    const description = locale.description.replaceAll("{title}", pageTitle);
    if (/<title\b[^>]*>[\s\S]*?<\/title>/i.test(html)) {
        html = html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/i, `<title>${escapeHtml(localizedTitle)}</title>`);
    } else {
        html = html.replace(/<\/head\s*>/i, `<title>${escapeHtml(localizedTitle)}</title>\n</head>`);
    }

    html = updateMeta(html, "description", description);
    html = updateMeta(html, "og:title", localizedTitle);
    html = updateMeta(html, "og:description", description);
    html = updateMeta(html, "og:locale", locale.ogLocale);
    html = updateMeta(html, "og:url", `${siteOrigin}${canonicalPath(relativePath, locale.code)}`);
    html = updateMeta(html, "og:image:alt", localizedTitle);
    html = updateMeta(html, "twitter:title", localizedTitle);
    html = updateMeta(html, "twitter:description", description);
    html = updateMeta(html, "twitter:url", `${siteOrigin}${canonicalPath(relativePath, locale.code)}`);
    html = updateMeta(html, "twitter:image:alt", "Cinelux");

    return updateCanonicalAndAlternates(html, relativePath, locale);
}

function translatestructuredData(html, relativePath, locale, sourceTitle) {
    const pageTitle = sourceTitle.split(/\s+\|\s+/)[0].split(/\s+[—–]\s+/)[0].trim() || "Cinelux";
    const localizedTitle = `${pageTitle} | ${locale.titlesuffix}`;
    const description = locale.description.replaceAll("{title}", pageTitle);
    const localizedUrl = `${siteOrigin}${canonicalPath(relativePath, locale.code)}`;
    const sourceUrl = `${siteOrigin}${sitePath(relativePath)}`;

    return html.replace(/<script\b([^>]*)>([\s\S]*?)<\/script\s*>/gi, (whole, attributesText, content) => {
        const attributes = parseAttributes(`<script ${attributesText}>`);
        if (attributes.type?.toLowerCase() !== "application/ld+json") return whole;

        let data;
        try {
            data = JSON.parse(content);
        } catch (error) {
            throw new Error(`Invalid JSON-LD in ${relativePath}`, { cause: error });
        }

        const visit = value => {
            if (Array.isArray(value)) {
                value.forEach(visit);
                return;
            }
            if (!value || typeof value !== "object") return;

            const types = Array.isArray(value["@type"]) ? value["@type"] : [value["@type"]];
            if (types.includes("WebPage")) {
                value.name = localizedTitle;
                value.description = description;
                value.url = localizedUrl;
                value.inLanguage = locale.code;
            } else if (types.includes("Website")) {
                value.description = locale.description.replaceAll("{title}", "Cinelux");
                value.inLanguage = locale.code;
            } else if (value.url === sourceUrl) {
                value.url = localizedUrl;
            }

            Object.values(value).forEach(visit);
        };
        visit(data);
        return `<script${attributesText}>${JSON.stringify(data, null, 2)}</script>`;
    });
}

function sourceMapKey(value) {
    return value.replaceAll("\\", "/").replace(/^\/+/, "");
}

function makesourceMap(pagePaths) {
    const pages = new Map();
    for (const pagePath of pagePaths) {
        const key = sourceMapKey(pagePath);
        pages.set(key, key);
        pages.set(key.toLowerCase(), key);
    }
    pages.set("", "index.html");
    pages.set("index.html", "index.html");
    pages.set("index.html".toLowerCase(), "index.html");
    return pages;
}

function rewriteUrl(value, sourcePath, locale, sourceMap) {
    const trimmed = value.trim();
    if (!trimmed) return value;
    if (trimmed.startsWith("#")) {
        return `${localePath(sourcePath, locale.code)}${trimmed}`;
    }
    if (trimmed.startsWith("?")) {
        return `${localePath(sourcePath, locale.code)}${trimmed}`;
    }
    if (/^(?:data:|blob:|javascript:|mailto:|tel:|\/\/)/i.test(trimmed)) {
        return value;
    }

    let resolved;
    try {
        resolved = new URL(trimmed, `${siteOrigin}/${encodePath(sourcePath)}`);
    } catch (error) {
        throw new Error(`Invalid URL "${value}" in ${sourcePath}`, { cause: error });
    }
    if (resolved.origin !== siteOrigin) return value;

    let decodedPath;
    try {
        decodedPath = decodeURIComponent(resolved.pathname);
    } catch (error) {
        throw new Error(`Invalid encoded URL "${value}" in ${sourcePath}`, { cause: error });
    }
    if (decodedPath.startsWith(`/${localeDirectory}/`)) return value;
    const targetPath = sourceMap.get(sourceMapKey(decodedPath)) ?? sourceMap.get(sourceMapKey(decodedPath).toLowerCase());
    const basePath = targetPath ? localePath(targetPath, locale.code) : `/${encodePath(sourceMapKey(decodedPath))}`;
    return `${basePath}${resolved.search}${resolved.hash}`;
}

function rewriteReferences(html, relativePath, locale, sourceMap) {
    html = html.replace(/<(?:a|area|link|script|img|source|video|audio|iframe|form|input|object)\b[^>]*>/gi, tag => {
        const attributes = parseAttributes(tag);
        const rel = attributes.rel?.toLowerCase().split(/\s+/) ?? [];
        if (tag.startsWith("<link") && (rel.includes("canonical") || rel.includes("alternate"))) return tag;
        return tag.replace(/(\s)(href|src|poster|action)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi,
            (whole, space, name, doubleQuoted, singleQuoted, unquoted) => {
                const value = doubleQuoted ?? singleQuoted ?? unquoted;
                const rewritten = rewriteUrl(value, relativePath, locale, sourceMap);
                return `${space}${name}="${rewritten}"`;
            });
    });
    html = html.replace(/<style\b[^>]*>[\s\S]*?<\/style\s*>/gi, style =>
        style.replace(/url\(\s*(["']?)([^)"']+)\1\s*\)/gi, (whole, quote, value) =>
            `url(${quote}${rewriteUrl(value, relativePath, locale, sourceMap)}${quote})`
        )
    );

    html = html.replace(/<base\b[^>]*>/gi, "");
    html = html.replace(/<head\b[^>]*>/i, match => `${match}\n<base href="/">`);
    return html;
}

function addDynamicLinkLocalization(html, locale) {
    const prefix = `/${localeDirectory}/${locale.code}/`;
    const script = `<script>
(() => {
  const prefix = ${JSON.stringify(prefix)};
  const rewrite = (root) => {
    if (root.matches && root.matches("a[href]")) rewriteLink(root);
    root.querySelectorAll?.("a[href]").forEach(rewriteLink);
  };
  const rewriteLink = (link) => {
    const url = new URL(link.href, location.href);
    if (url.origin === location.origin && !url.pathname.startsWith(prefix) &&
        /^\\/(?:index\\.html|App\\.html|Genre\\/|Genres\\/)/i.test(url.pathname)) {
      link.href = prefix + url.pathname.replace(/^\\/+/, "") + url.search + url.hash;
    }
  };
  new MutationObserver(records => records.forEach(record =>
    record.addedNodes.forEach(node => { if (node.nodeType === Node.ELEMENT_NODE) rewrite(node); })
  )).observe(document.documentElement, { childList: true, subtree: true });
  document.addEventListener("DOMContentLoaded", () => rewrite(document));
})();
</script>`;
    return html.replace(/<\/body\s*>/i, `${script}\n</body>`);
}

async function findPages(directory) {
    const pages = [];
    async function visit(current) {
        for (const entry of await readdir(current, { withFileTypes: true })) {
            if (entry.isDirectory()) {
                if (!skippedDirectories.has(entry.name)) await visit(join(current, entry.name));
            } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".html")) {
                pages.push(sourceMapKey(relative(projectRoot, join(current, entry.name))));
            }
        }
    }
    await visit(directory);
    return pages.sort((first, second) => first.localeCompare(second));
}

export async function generateLocalizedPages({ outputRoot, pageLimit = Infinity } = {}) {
    const destination = resolve(outputRoot ?? join(projectRoot, localeDirectory));
    const pagePaths = await findPages(projectRoot);
    const selectedPages = pagePaths.slice(0, pageLimit);
    const sourceMap = makesourceMap(pagePaths);

    for (const code of Object.keys(locales)) {
        for (const relativePath of selectedPages) {
            const sourcePath = join(projectRoot, ...relativePath.split("/"));
            const destinationPath = join(destination, code, ...relativePath.split("/"));
            const source = await readFile(sourcePath, "utf8");
            const titleMatch = source.match(/<title\b[^>]*>([\s\S]*?)<\/title>/i);
            const sourceTitle = titleMatch ? decodeHtml(titleMatch[1].replace(/<[^>]*>/g, "").trim()) : "Cinelux";
            let localized = translateUi(source, locales[code].labels);
            localized = translateLanguageAttribute(localized, locales[code]);
            localized = translateseo(localized, relativePath, locales[code], sourceTitle);
            localized = translatestructuredData(localized, relativePath, locales[code], sourceTitle);
            localized = rewriteReferences(localized, relativePath, locales[code], sourceMap);
            localized = addDynamicLinkLocalization(localized, locales[code]);
            await mkdir(dirname(destinationPath), { recursive: true });
            await writeFile(destinationPath, localized, "utf8");
        }
    }

    return { pageCount: selectedPages.length, localeCount: Object.keys(locales).length, pagePaths: selectedPages };
}

export async function addEnglishAlternates({ outputRoot, pagePaths }) {
    for (const relativePath of pagePaths) {
        const outputPath = join(outputRoot, ...relativePath.split("/"));
        let html = await readFile(outputPath, "utf8");
        html = html.replace(/<link\b[^>]*>/gi, tag => {
            const attributes = parseAttributes(tag);
            return attributes.rel?.toLowerCase().split(/\s+/).includes("alternate") ? "" : tag;
        });
        const alternates = [
            `<link rel="alternate" hreflang="en" href="${siteOrigin}${sitePath(relativePath)}">`,
            ...Object.keys(locales).map(code =>
                `<link rel="alternate" hreflang="${code}" href="${siteOrigin}${canonicalPath(relativePath, code)}">`
            ),
            `<link rel="alternate" hreflang="x-default" href="${siteOrigin}${sitePath(relativePath)}">`
        ];
        html = html.replace(/<\/head\s*>/i, `${alternates.join("\n")}\n</head>`);
        await writeFile(outputPath, html, "utf8");
    }
}

function readPageLimit(argumentsList) {
    const option = argumentsList.find(argument => argument.startsWith("--limit="));
    if (!option) return Infinity;
    const limit = Number(option.slice("--limit=".length));
    if (!Number.isInteger(limit) || limit < 1) {
        throw new Error("--limit must be a positive integer.");
    }
    return limit;
}

async function main() {
    const outputOption = process.argv.slice(2).find(argument => argument.startsWith("--output="));
    const outputRoot = outputOption ? resolve(outputOption.slice("--output=".length)) : undefined;
    const result = await generateLocalizedPages({
        outputRoot,
        pageLimit: readPageLimit(process.argv.slice(2))
    });
    console.log(`Generated ${result.pageCount} pages for ${result.localeCount} locales.`);
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
    await main();
}
