(()=>{let e=document.currentScript&&document.currentScript.src;if(!e){console.error("Cinelux search could not determine its Script URL.");return}let t=new URL("../../",e),r=new URL("../Api/Data.json",e),a=new URL("../Api/algolia-config.json",e),i=["objectID","title","description","genres","type","year","rating","poster","url"],n=`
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
    `,l=document.createElement("style");l.textContent=n,document.head.append(l);let c=document.createElement("button");c.className="cx-search-trigger",c.type="button",c.setAttribute("aria-haspopup","dialog"),c.setAttribute("aria-controls","cx-search-overlay"),c.innerHTML='<span aria-hidden="true">⌕</span><span>search titles</span><kbd>Ctrl K</kbd>';let o=document.createElement("div");o.className="cx-search-overlay",o.id="cx-search-overlay",o.hidden=!0,o.innerHTML=`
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
    `,document.body.append(c,o);let s=o.querySelector(".cx-search-input"),d=o.querySelector(".cx-search-field"),p=o.querySelector(".cx-search-genre"),h=o.querySelector(".cx-search-year"),x=o.querySelector(".cx-search-type"),u=o.querySelector(".cx-search-sort"),g=o.querySelector(".cx-search-count"),f=o.querySelector(".cx-search-list"),y=o.querySelector(".cx-search-more"),b=o.querySelector(".cx-search-close"),m,$=!1,_=[],v,S,w=0,k,A,E=0,C=0,L=0,T=e=>String(e||"").trim().toLocaleLowerCase(),N=e=>({Movie:"Movies","TV Show":"TV Shows",Short:"Short Films"})[e]||e;function q(){o.hidden=!0,A&&"function"==typeof A.focus&&A.focus()}function z(){A=document.activeElement,o.hidden=!1,s.focus(),m||(m=P())}function j(e,t){let r=document.createElement("option");return r.value=t,r.textContent=e,r}function I(e){return!0===e.enabled&&"string"==typeof e.appId&&/^[A-Za-z0-9]+$/.test(e.appId)&&"string"==typeof e.searchOnlyApiKey&&e.searchOnlyApiKey.length>0&&!e.searchOnlyApiKey.startsWith("YOUR_")&&"string"==typeof e.indexName&&/^[A-Za-z0-9_-]+$/.test(e.indexName)}async function P(){try{let e=await fetch(r);if(!e.ok)throw Error(`Catalog request failed with HTTP ${e.status}.`);let t=await e.json(),i=null;try{let n=await fetch(a);n.ok?i=await n.json():console.warn(`Algolia configuration unavailable (HTTP ${n.status}); using local search.`)}catch(l){console.warn("Algolia configuration could not be loaded; using local search.",l)}if(!t||!Array.isArray(t.data))throw Error("The catalog must contain a data array.");_=t.data,(v=i&&"object"==typeof i?i:null)&&!0===v.enabled&&!I(v)&&(console.warn("Algolia configuration is invalid; using local search."),v=null);let c=[...new Set(_.flatMap(e=>Array.isArray(e.genres)?e.genres:[]))].filter(Boolean).sort((e,t)=>e.localeCompare(t)),o=[...new Set(_.map(e=>e.type).filter(Boolean))].sort((e,t)=>e.localeCompare(t)),s=[...new Set(_.map(e=>e.year).filter(e=>Number.isInteger(e)))].sort((e,t)=>t-e);c.forEach(e=>{p.append(j(e,e))}),o.forEach(e=>{x.append(j(N(e),e))}),s.forEach(e=>{h.append(j(String(e),String(e)))}),$=!0}catch(d){$=!1,console.error("Cinelux search initialization failed.",d),g.textContent=d.message||"search could not be initialized."}}function H(e,t,r="all"){let a=T(t);if(!a)return 0;let i=T(e.title),n=(Array.isArray(e.genres)?e.genres:[]).map(T),l=T(e.description),c=String(e.year||"");return"title"===r?i===a?3:i.startsWith(a)?2:i.includes(a)?1:-1:"genres"===r?n.some(e=>e.includes(a))?1:-1:"year"===r?c.includes(a)?2:-1:i===a?3:i.startsWith(a)?2:i.includes(a)||n.some(e=>e.includes(a))||c.includes(a)?1:l.includes(a)?.5:-1}function K(e){if(!e||"string"!=typeof e.url||!e.url.trim()||"string"!=typeof e.title)throw Error("A search result has an invalid title or URL.");let r=document.createElement("a");r.className="cx-search-result",r.href=new URL(e.url,t).href;let a=document.createElement("img");a.className="cx-search-poster",a.alt="",a.loading="lazy","string"==typeof e.poster&&e.poster&&(a.src=new URL(e.poster,t).href),a.addEventListener("error",()=>a.removeAttribute("src"),{once:!0});let i=document.createElement("div"),n=document.createElement("h3");n.className="cx-search-result-title",n.textContent=e.title;let l=document.createElement("p");l.className="cx-search-result-meta";let c=Array.isArray(e.genres)?e.genres.join(" \xb7 "):"";l.textContent=[N(e.type),e.year,c].filter(Boolean).join(" \xb7 ");let o=document.createElement("p");o.className="cx-search-result-description",o.textContent=e.description||"Open this title to See more details.",i.append(n,l,o);let s=document.createElement("Span");return s.className="cx-search-result-arrow",s.setAttribute("aria-hidden","true"),s.textContent="›",r.append(a,i,s),r}function O(e,t){if(t||f.replaceChildren(),e.length)e.forEach(e=>{f.append(K(e))});else if(!t){let r=document.createElement("p");r.className="cx-search-empty",r.textContent="No titles match your search. Try another keyword or filter.",f.append(r)}y.hidden=E+1>=C}function M(){return[p.value?`genres:${JSON.stringify(p.value)}`:"",x.value?`type:${JSON.stringify(x.value)}`:"",h.value?`year:${h.value}`:""].filter(Boolean).join(" AND ")}function F(){return"title"===u.value?`${v.indexName}_title_asc`:"newest"===u.value?`${v.indexName}_year_desc`:v.indexName}async function D(e,t,r){let a={all:["title","genres","year","description"],title:["title"],genres:["genres"],year:["year"]},n=new URLSearchParams({query:e,page:String(t),hitsPerPage:String(20),facets:JSON.stringify(["genres","type","year"]),restrictSearchableAttributes:JSON.stringify(a[d.value]||a.all),attributesToRetrieve:JSON.stringify(i)}),l=M();l&&n.set("filters",l);let c=`https://${v.appId}-dsn.algolia.net/1/indexes/${encodeURIComponent(F())}/query`,o=await fetch(c,{method:"POST",headers:{"content-type":"application/json","x-algolia-application-id":v.appId,"x-algolia-api-key":v.searchOnlyApiKey},body:JSON.stringify({params:n.toString()}),signal:r}),s=await o.json();if(!o.ok)throw Error(s.message||`Algolia search failed with HTTP ${o.status}.`);if(!Array.isArray(s.hits)||!Number.isInteger(s.nbPages)||!Number.isInteger(s.nbHits))throw Error("Algolia returned an invalid search response.");return s}function R(e,t){let r=_.filter(t=>{let r=!e||H(t,e,d.value)>=0,a=!p.value||Array.isArray(t.genres)&&t.genres.includes(p.value),i=!x.value||t.type===x.value,n=!h.value||t.year===Number(h.value);return r&&a&&i&&n}).sort((t,r)=>"title"===u.value?t.title.localeCompare(r.title):"newest"===u.value?(r.year||0)-(t.year||0)||t.title.localeCompare(r.title):H(r,e,d.value)-H(t,e,d.value)||t.title.localeCompare(r.title));return C=Math.ceil((L=r.length)/20),E=t,r.slice(20*t,(t+1)*20)}async function U({append:e=!1}={}){if(!$)return;S&&S.abort(),S=new AbortController;let t=S,r=++w,a=s.value.trim();if(!a){E=0,C=0,L=0,f.replaceChildren(),g.textContent="Enter a title, genre, or keyword to search.",y.hidden=!0,y.disabled=!1,y.textContent="Load more";return}let i=e?E+1:0;e?(y.disabled=!0,y.textContent="Loading…"):(E=0,C=0,L=0,f.replaceChildren(),g.textContent="Searching…");try{let n,l=!1;if(v&&I(v))try{let c=await D(a,i,t.signal);if(r!==w)return;E=c.page,C=c.nbPages,L=c.nbHits,n=c.hits}catch(o){if("AbortError"===o.name)throw o;console.warn("Algolia search failed; falling back to the local catalogue.",o),l=!0,n=R(a,e?0:i)}else l=!0,n=R(a,i);if(r!==w)return;g.textContent=`${L} ${1===L?"title":"titles"} found`+(l?" \xb7 Local search":" \xb7 Algolia"),O(n,(!l||!e)&&e)}catch(d){if("AbortError"===d.name||r!==w)return;console.error("Cinelux search request failed.",d),e||f.replaceChildren(),g.textContent=d.message||"search request failed. Please try again.",y.hidden=!0}finally{r===w&&(y.disabled=!1,y.textContent="Load more")}}function W(){window.clearTimeout(k),k=window.setTimeout(()=>{m&&U()},180)}c.addEventListener("click",z),b.addEventListener("click",q),y.addEventListener("click",()=>{U({append:!0})}),o.addEventListener("click",e=>{e.target===o&&q()}),s.addEventListener("input",W),p.addEventListener("change",()=>{U()}),h.addEventListener("change",()=>{U()}),x.addEventListener("change",()=>{U()}),d.addEventListener("change",()=>{U()}),u.addEventListener("change",()=>{U()}),document.addEventListener("keydown",e=>{(e.ctrlKey||e.metaKey)&&"k"===e.key.toLowerCase()?(e.preventDefault(),o.hidden?z():s.focus()):"Escape"!==e.key||o.hidden||q()})})();
