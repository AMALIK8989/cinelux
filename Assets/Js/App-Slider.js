function preloadImages(e){return Promise.all(e.map(e=>new Promise(t=>{let a=new Image;a.onload=a.onerror=t,a.src=e})))}async function buildslider(e){let t=document.getElementById("totNum"),a=document.getElementById("bgWrapper"),n=document.getElementById("posterWrapper"),s=document.getElementById("movieTitle"),l=document.getElementById("movieDesc"),r=document.getElementById("watchBtn"),i=document.getElementById("trailerBtn"),d=document.getElementById("genreTags"),o=document.getElementById("curNum"),p=document.getElementById("progressBar"),c=document.getElementById("prevBtn"),g=document.getElementById("nextBtn"),$=document.getElementById("Slider-section");t.textContent=String(e.length).padStart(2,"0"),a.innerHTML=e.map(e=>`
        <div class="swiper-slide" style="background-image:url('${e.bgImage}')"></div>
    `).join(""),n.innerHTML=e.map(e=>`
        <div class="swiper-slide">
            <span class="poster-badge">${e.badge}</span>
            <img src="${e.poster}" alt="${e.title}"  loading="lazy"
    decoding="async">
            <div class="poster-rating">
                <svg viewBox="0 0 24 24">
                    <polygon points="12 2 15.09 8.26 22 9.27
                                17 14.14 18.18 21.02
                                12 17.77 5.82 21.02
                                7 14.14 2 9.27
                                8.91 8.26 12 2"/>
                </svg>
                ${e.rating}
            </div>
        </div>
    `).join(""),await preloadImages(e.flatMap(e=>[e.bgImage]));let m,y=0,_=new Swiper("#bg-Swiper",{loop:!0,effect:"fade",fadeEffect:{crossFade:!0},speed:900,allowTouchMove:!1}),w=new Swiper("#poster-Swiper",{loop:!0,centeredSlides:!0,slidesPerView:3,spaceBetween:18,lazyPreloadPrevNext:1,speed:700,grabCursor:!0,autoplay:{delay:5e3,disableOnInteraction:!1},breakpoints:{0:{slidesPerView:2,spaceBetween:12},768:{slidesPerView:3,spaceBetween:18},1200:{slidesPerView:3,spaceBetween:19}},on:{slideChange(){var e;e=this.realIndex,_.slideToLoop(e,900),v(e),B()}}});function v(t){let a=e[t],n=document.querySelectorAll(".ca");n.forEach(e=>e.classList.remove("vis")),setTimeout(()=>{s.textContent=a.title,l.textContent=a.description,r.href=a.watchUrl,i.href=a.trailerUrl,d.innerHTML=a.genres.map(e=>`<span class="genre-tag">${e}</span>`).join(""),o.textContent=String(t+1).padStart(2,"0"),n.forEach(e=>e.classList.add("vis"))},180)}function B(){clearInterval(m),y=0,p.style.width="0%";m=setInterval(()=>{y=Math.min(y+1.2,100),p.style.width=y+"%",y>=100&&clearInterval(m)},60)}c.onclick=()=>{w.slidePrev()},g.onclick=()=>{w.slideNext()},$.addEventListener("mouseenter",()=>{w.autoplay.stop(),clearInterval(m)}),$.addEventListener("mouseleave",()=>{w.autoplay.start(),B()}),v(0),B()}document.addEventListener("DOMContentLoaded",async()=>{try{let e=await fetch("../../Assets/Api/slide.json");if(!e.ok)throw Error("Unable to load Slider data.");let t=await e.json(),a=t.data;await buildslider(a)}catch(n){console.error(n)}});
