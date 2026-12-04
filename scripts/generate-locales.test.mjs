import assert from "node:assert/strict";
import { cp, mkdir, mkdtemp, readFile, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { tmpdir } from "node:os";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";
import { addEnglishAlternates, generateLocalizedPages } from "./generate-locales.mjs";

const projectRoot = resolve(fileURLToPath(new URL("..", import.meta.url)));
const temporaryRoot = await mkdtemp(join(tmpdir(), "cinelux-locales-"));
after(async () => rm(temporaryRoot, { recursive: true, force: true }));

test("generates localized SEO, directions, and nested internal links", async () => {
    const outputRoot = join(temporaryRoot, "localized");
    const result = await generateLocalizedPages({ outputRoot, pageLimit: 2 });
    assert.equal(result.pageCount, 2);
    assert.equal(result.localeCount, 17);
    assert.ok(result.pagePaths.includes("Genre/Action.html"));

    const arabicPage = await readFile(join(outputRoot, "ar", "Genre", "Action.html"), "utf8");
    assert.match(arabicPage, /<html\b[^>]*lang="ar"[^>]*dir="rtl"/i);
    assert.match(arabicPage, /<title>Action Movies \| أفلام ومسلسلات للمشاهدة على Cinelux<\/title>/);
    assert.match(arabicPage, /name="description" content="اكتشف Action Movies/);
    assert.match(arabicPage, /rel="canonical" href="https:\/\/cineluxx\.netlify\.app\/href\/lang\/ar\/Genre\/Action\.html"/);
    assert.match(arabicPage, /hreflang="en" href="https:\/\/cineluxx\.netlify\.app\/Genre\/Action\.html"/);
    assert.match(arabicPage, /href="\/href\/lang\/ar\/App\.html"/);
    assert.match(arabicPage, /href="\/Assets\/Css\/cinelux-theme-2\.css"/);
    assert.match(arabicPage, />الرئيسية</);

    const chinesePage = await readFile(join(outputRoot, "zh", "Genre", "Action.html"), "utf8");
    assert.match(chinesePage, /<html\b[^>]*lang="zh"[^>]*dir="ltr"/i);
    assert.match(chinesePage, /content="zh_CN"/);

    const englishOutput = join(temporaryRoot, "english");
    for (const pagePath of result.pagePaths) {
        const source = join(projectRoot, ...pagePath.split("/"));
        const destination = join(englishOutput, ...pagePath.split("/"));
        await mkdir(dirname(destination), { recursive: true });
        await cp(source, destination);
    }
    await addEnglishAlternates({ outputRoot: englishOutput, pagePaths: result.pagePaths });
    const englishPage = await readFile(join(englishOutput, "Genre", "Action.html"), "utf8");
    assert.match(englishPage, /hreflang="en" href="https:\/\/cineluxx\.netlify\.app\/Genre\/Action\.html"/);
    assert.match(englishPage, /hreflang="ar" href="https:\/\/cineluxx\.netlify\.app\/href\/lang\/ar\/Genre\/Action\.html"/);
});
