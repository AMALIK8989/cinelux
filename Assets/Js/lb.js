(function () {
    'use Strict';

    /* =====================================================
       CINELUXX — BELOW HER MOUTH
       COMPLETE MOMENTs SLIDER + LIGHTBOX SCRIPT
       Supports MP4 and GIF.
       MP4 never autoplays; playback requires user action.
    ===================================================== */

    if (window.__cxBelowHerMouthMomentsInit) return;
    window.__cxBelowHerMouthMomentsInit = true;

    var reduceMotion = window.matchMedia &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* =====================================================
       01. SCREENsHOT SLOTs
    ===================================================== */

    document.querySelectorAll('.cx-shot-frame').forEach(function (frame) {
        var img = frame.querySelector('img');
        if (!img) return;

        function markMissing() {
            frame.classList.add('cx-missing');
            frame.dataset.label = frame.dataset.label || 'Image unavailable';
        }

        img.addEventListener('error', markMissing);

        if (img.complete && img.naturalWidth === 0) {
            markMissing();
        }
    });

    document.querySelectorAll('.cx-shot-frame .cx-reveal-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            var frame = btn.closest('.cx-shot-frame');
            if (frame) frame.classList.add('cx-revealed');
        });
    });

    /* =====================================================
       02. ELEMENT REFERENCEs
    ===================================================== */

    var sliderEl = document.querySelector('.cx-gif-Swiper');
    var thumbs = Array.prototype.slice.call(
        document.querySelectorAll('.cx-gif-thumb')
    );

    var lb = document.getElementById('cxLightbox');
    var lbSwiperEl = document.getElementById('cxLbSwiper');
    var wrapper = document.getElementById('cxLbWrapper');

    var countEl = document.getElementById('cxLbCount');
    var captionEl = document.getElementById('cxLbCaption');

    var btnPause = document.getElementById('cxLbPause');
    var btnReplay = document.getElementById('cxLbReplay');
    var btnFullscreen = document.getElementById('cxLbFs');
    var btnClose = document.getElementById('cxLbClose');
    var btnPrev = document.getElementById('cxLbPrev');
    var btnNext = document.getElementById('cxLbNext');

    var slider = null;
    var lightboxSwiper = null;
    var stages = [];
    var lastFocus = null;

    /* =====================================================
       03. INITIALIsE THE INLINE MOMENTs SLIDER
    ===================================================== */

    if (sliderEl && typeof window.Swiper !== 'undefined') {
        slider = new window.Swiper(sliderEl, {
            slidesPerView: 1,
            spaceBetween: 18,
            grabCursor: true,
            watchOverflow: true,
            speed: reduceMotion ? 0 : 450,

            pagination: {
                el: '.cx-gif-pagination',
                clickable: true
            },

            navigation: {
                prevEl: '.cx-gif-prev',
                nextEl: '.cx-gif-next'
            },

            a11y: {
                enabled: true,
                prevslideMessage: 'Previous clips',
                nextslideMessage: 'Next clips'
            },

            breakpoints: {
                576: {
                    slidesPerView: 2,
                    spaceBetween: 20
                },
                992: {
                    slidesPerView: 3,
                    spaceBetween: 22
                }
            }
        });
    }

    /* The slider can Still initialise independently if no lightbox exists. */
    if (!thumbs.length || !lb || !lbSwiperEl || !wrapper ||
        typeof window.Swiper === 'undefined') {
        return;
    }

    if (!countEl || !captionEl || !btnPause || !btnReplay ||
        !btnFullscreen || !btnClose || !btnPrev || !btnNext) {
        console.error('Cineluxx lightbox: one or more required controls are missing.');
        return;
    }

    /* =====================================================
       04. HELPERs
    ===================================================== */

    function isOpen() {
        return !lb.hidden;
    }

    function mediaUrl(path) {
        if (!path) return '';
        try {
            return new URL(path, document.baseURI).href;
        } catch (error) {
            return path;
        }
    }

    function setPauseIcon(isPaused) {
        btnPause.innerHTML = isPaused
            ? '<i class="bi bi-play-fill" aria-hidden="true"></i>'
            : '<i class="bi bi-pause-fill" aria-hidden="true"></i>';

        btnPause.setAttribute('aria-label', isPaused ? 'Play' : 'Pause');
        btnPause.title = isPaused ? 'Play' : 'Pause';
    }

    function setFullscreenIcon(isFullscreen) {
        btnFullscreen.innerHTML = isFullscreen
            ? '<i class="bi bi-fullscreen-exit" aria-hidden="true"></i>'
            : '<i class="bi bi-fullscreen" aria-hidden="true"></i>';

        btnFullscreen.setAttribute(
            'aria-label',
            isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen'
        );
        btnFullscreen.title = isFullscreen ? 'Exit fullscreen' : 'Enter fullscreen';
    }

    function markstageMissing(stage, type) {
        if (!stage) return;
        stage.classList.add('cx-missing');
        stage.dataset.label = (type === 'video' ? 'MP4' : 'GIF') +
            ' file could not be loaded';
    }

    /* =====================================================
       05. VALIDATE THUMBNAIL MEDIA
    ===================================================== */

    thumbs.forEach(function (thumb) {
        var type = thumb.dataset.type || 'gif';

        if (type === 'video') {
            var video = thumb.querySelector('video');

            if (!video) {
                thumb.classList.add('cx-missing');
                thumb.dataset.label = 'MP4 preview unavailable';
                return;
            }

            video.muted = true;
            video.playsInline = true;
            video.preload = 'metadata';
            video.autoplay = false;
            video.removeAttribute('autoplay');

            video.addEventListener('error', function () {
                thumb.classList.add('cx-missing');
                thumb.dataset.label = 'MP4 preview unavailable';
            });

        } else {
            var img = thumb.querySelector('img');

            if (!img) {
                thumb.classList.add('cx-missing');
                thumb.dataset.label = 'GIF preview unavailable';
                return;
            }

            function markGifMissing() {
                thumb.classList.add('cx-missing');
                thumb.dataset.label = 'GIF preview unavailable';
            }

            img.addEventListener('error', markGifMissing);

            if (img.complete && img.naturalWidth === 0) {
                markGifMissing();
            }
        }
    });

    /* =====================================================
       06. BUILD LIGHTBOX SLIDEs
    ===================================================== */

    function buildLightboxslides() {
        wrapper.innerHTML = '';
        stages = [];

        thumbs.forEach(function (thumb) {
            var type = thumb.dataset.type === 'video' ? 'video' : 'gif';
            var slide = document.createElement('div');
            slide.className = 'swiper-slide';

            var stage = document.createElement('div');
            stage.className = 'cx-lb-stage';
            stage.dataset.type = type;
            stage.dataset.label = (type === 'video' ? 'MP4' : 'GIF') +
                ' file could not be loaded';

            if (thumb.classList.contains('cx-mature')) {
                stage.classList.add('cx-mature');
            }

            if (thumb.classList.contains('cx-revealed')) {
                stage.classList.add('cx-revealed');
            }

            if (type === 'video') {
                var video = document.createElement('video');

                video.className = 'cx-lb-video';
                video.controls = true;
                video.playsInline = true;
                video.preload = 'none';
                video.autoplay = false;
                video.muted = false;

                video.setAttribute('controls', '');
                video.setAttribute('playsinline', '');
                video.setAttribute('preload', 'none');
                video.setAttribute('controlslist', 'nodownload');

                video.dataset.src = thumb.dataset.video || '';

                video.addEventListener('error', function () {
                    markstageMissing(stage, 'video');
                });

                video.addEventListener('play', function () {
                    if (lightboxSwiper &&
                        lightboxSwiper.activeIndex === stages.indexOf(stage)) {
                        setPauseIcon(false);
                    }
                });

                video.addEventListener('pause', function () {
                    if (lightboxSwiper &&
                        lightboxSwiper.activeIndex === stages.indexOf(stage)) {
                        setPauseIcon(true);
                    }
                });

                video.addEventListener('ended', function () {
                    if (lightboxSwiper &&
                        lightboxSwiper.activeIndex === stages.indexOf(stage)) {
                        setPauseIcon(true);
                    }
                });

                stage.appendChild(video);

            } else {
                var img = document.createElement('img');
                img.alt = thumb.dataset.caption || 'Animated Scene';
                img.dataset.src = thumb.dataset.gif || '';

                img.addEventListener('error', function () {
                    markstageMissing(stage, 'gif');
                });

                stage.appendChild(img);

                var canvas = document.createElement('canvas');
                canvas.setAttribute('aria-hidden', 'true');
                stage.appendChild(canvas);
            }

            /* Mature clips require a Separate reveal inside the lightbox. */
            if (thumb.classList.contains('cx-mature')) {
                var reveal = document.createElement('button');

                reveal.type = 'button';
                reveal.className = 'cx-reveal-btn';
                reveal.textContent = 'show clip (18+)';

                reveal.addEventListener('click', function (event) {
                    event.stopPropagation();
                    stage.classList.add('cx-revealed');
                    thumb.classList.add('cx-revealed');
                });

                stage.appendChild(reveal);
            }

            /* Clicking only the empty black stage closes the viewer. */
            stage.addEventListener('click', function (event) {
                if (event.target === stage) closeLightbox();
            });

            slide.appendChild(stage);
            wrapper.appendChild(slide);
            stages.push(stage);
        });
    }

    /* =====================================================
       07. LOAD THE SELECTED MEDIA
       Adjacent media may preload metadata, but never plays.
    ===================================================== */

    function loadstage(index) {
        if (index < 0 || index >= stages.length) return;

        var stage = stages[index];
        if (!stage) return;

        if (stage.dataset.type === 'video') {
            var video = stage.querySelector('video');
            if (!video) return;

            if (!video.getAttribute('src') && video.dataset.src) {
                video.src = mediaUrl(video.dataset.src);
                video.load();
            }

        } else {
            var img = stage.querySelector('img');
            if (!img) return;

            if (!img.getAttribute('src') && img.dataset.src) {
                img.src = mediaUrl(img.dataset.src);
            }
        }
    }

    /* =====================================================
       08. STOP AND UNLOAD ALL LIGHTBOX MEDIA
    ===================================================== */

    function unloadAll() {
        stages.forEach(function (stage) {
            stage.classList.remove('cx-frozen');

            var video = stage.querySelector('video');
            if (video) {
                video.pause();
                video.removeAttribute('src');
                video.load();
            }

            var img = stage.querySelector('img');
            if (img) img.removeAttribute('src');

            var canvas = stage.querySelector('canvas');
            if (canvas) {
                canvas.width = 0;
                canvas.height = 0;
            }

            stage.classList.remove('cx-missing');
        });
    }

    /* =====================================================
       09. GIF PAUsE — FREEZE CURRENT FRAME TO CANVAs
    ===================================================== */

    function freezeGif(stage, img, canvas) {
        if (!img || !canvas || !img.complete || !img.naturalWidth) return;

        try {
            canvas.width = img.naturalWidth;
            canvas.height = img.naturalHeight;

            var context = canvas.getContext('2d');
            if (!context) return;

            context.drawImage(img, 0, 0);
            stage.classList.add('cx-frozen');
            setPauseIcon(true);
        } catch (error) {
            console.warn('Cineluxx: unable to freeze GIF frame.', error);
        }
    }

    /* =====================================================
       10. PLAY / PAUsE
    ===================================================== */

    function togglePause() {
        if (!lightboxSwiper || !stages.length) return;

        var stage = stages[lightboxSwiper.activeIndex];
        if (!stage) return;

        if (stage.dataset.type === 'video') {
            var video = stage.querySelector('video');
            if (!video || !video.getAttribute('src')) return;

            if (video.paused) {
                var playPromise = video.play();
                if (playPromise && typeof playPromise.catch === 'function') {
                    playPromise.catch(function (error) {
                        console.warn('Cineluxx: video playback was blocked.', error);
                    });
                }
            } else {
                video.pause();
            }
            return;
        }

        var img = stage.querySelector('img');
        var canvas = stage.querySelector('canvas');
        if (!img || !canvas) return;

        if (stage.classList.contains('cx-frozen')) {
            stage.classList.remove('cx-frozen');
            setPauseIcon(false);
            return;
        }

        freezeGif(stage, img, canvas);
    }

    /* =====================================================
       11. REPLAY
       MP4 replay is an explicit user action and Starts playback.
       GIF replay reloads the original animation.
    ===================================================== */

    function replayCurrent() {
        if (!lightboxSwiper || !stages.length) return;

        var stage = stages[lightboxSwiper.activeIndex];
        if (!stage) return;

        if (stage.dataset.type === 'video') {
            var video = stage.querySelector('video');
            if (!video || !video.getAttribute('src')) return;

            try {
                video.pause();
                video.currentTime = 0;

                var playPromise = video.play();
                if (playPromise && typeof playPromise.catch === 'function') {
                    playPromise.catch(function (error) {
                        console.warn('Cineluxx: replay was blocked.', error);
                    });
                }
            } catch (error) {
                console.warn('Cineluxx: unable to replay video.', error);
            }
            return;
        }

        var img = stage.querySelector('img');
        if (!img || !img.dataset.src) return;

        stage.classList.remove('cx-frozen');
        setPauseIcon(false);

        var source = img.dataset.src;
        img.removeAttribute('src');

        window.requestAnimationFrame(function () {
            img.src = mediaUrl(source);
        });
    }

    /* =====================================================
       12. FULLsCREEN
    ===================================================== */

    function toggleFullscreen() {
        if (document.fullscreenElement) {
            if (document.exitFullscreen) {
                document.exitFullscreen().catch(function () {});
            }
            return;
        }

        if (lb.requestFullscreen) {
            lb.requestFullscreen().catch(function (error) {
                console.warn('Cineluxx: fullscreen request was not accepted.', error);
            });
        }
    }

    /* =====================================================
       13. ACTIVE SLIDE UPDATE
    ===================================================== */

    function updateActiveslide() {
        if (!lightboxSwiper) return;

        var index = lightboxSwiper.activeIndex;

        unloadAll();

        setPauseIcon(true);

        loadstage(index - 1);
        loadstage(index);
        loadstage(index + 1);

        countEl.textContent = (index + 1) + ' / ' + stages.length;
        captionEl.textContent = thumbs[index].dataset.caption || '';
    }

    /* =====================================================
       14. INITIALIsE LIGHTBOX SWIPER
    ===================================================== */

    function initialiseLightbox() {
        if (lightboxSwiper) return;

        buildLightboxslides();

        lightboxSwiper = new window.Swiper(lbSwiperEl, {
            slidesPerView: 1,
            spaceBetween: 0,
            speed: reduceMotion ? 0 : 400,
            grabCursor: true,
            watchOverflow: true,
            navigation: {
                prevEl: btnPrev,
                nextEl: btnNext
            },
            a11y: {
                enabled: true,
                prevslideMessage: 'Previous clip',
                nextslideMessage: 'Next clip'
            },
            on: {
                slideChange: updateActiveslide
            }
        });
    }

    /* =====================================================
       15. OPEN LIGHTBOX
    ===================================================== */

    function openLightbox(index) {
        lastFocus = document.activeElement;

        initialiseLightbox();

        lb.hidden = false;
        lb.setAttribute('aria-hidden', 'false');

        document.documentElement.classList.add('cx-lb-lock');
        document.body.classList.add('cx-lb-lock');

        try {
            if (window.lenis && typeof window.lenis.stop === 'function') {
                window.lenis.stop();
            }
        } catch (error) {}

        lightboxSwiper.update();

        /* Third argument false prevents a duplicate slideChange callback. */
        lightboxSwiper.slideTo(index, 0, false);
        updateActiveslide();

        setPauseIcon(true);
        btnClose.focus();
    }

    /* =====================================================
       16. CLOsE LIGHTBOX
    ===================================================== */

    function closeLightbox() {
        if (!isOpen()) return;

        if (document.fullscreenElement && document.exitFullscreen) {
            document.exitFullscreen().catch(function () {});
        }

        unloadAll();

        lb.hidden = true;
        lb.setAttribute('aria-hidden', 'true');

        document.documentElement.classList.remove('cx-lb-lock');
        document.body.classList.remove('cx-lb-lock');

        try {
            if (window.lenis && typeof window.lenis.start === 'function') {
                window.lenis.start();
            }
        } catch (error) {}

        if (lastFocus && typeof lastFocus.focus === 'function') {
            lastFocus.focus();
        }
    }

    /* =====================================================
       17. THUMBNAIL CLICK
       Mature clips reveal on first click, open on Second click.
    ===================================================== */

    thumbs.forEach(function (thumb, index) {
        thumb.addEventListener('click', function () {
            if (thumb.classList.contains('cx-mature') &&
                !thumb.classList.contains('cx-revealed')) {
                thumb.classList.add('cx-revealed');
                return;
            }

            openLightbox(index);
        });
    });

    /* =====================================================
       18. PLAYER BUTTONs
    ===================================================== */

    btnClose.addEventListener('click', closeLightbox);
    btnPause.addEventListener('click', togglePause);
    btnReplay.addEventListener('click', replayCurrent);
    btnFullscreen.addEventListener('click', toggleFullscreen);

    btnPrev.addEventListener('click', function () {
        if (lightboxSwiper) lightboxSwiper.slidePrev();
    });

    btnNext.addEventListener('click', function () {
        if (lightboxSwiper) lightboxSwiper.slideNext();
    });

    /* =====================================================
       19. KEYBOARD NAVIGATION + FOCUs TRAP
    ===================================================== */

    document.addEventListener('keydown', function (event) {
        if (!isOpen()) return;

        var activeTag = document.activeElement &&
            document.activeElement.tagName;

        if (event.key === 'Escape') {
            event.preventDefault();
            closeLightbox();

        } else if (event.key === 'ArrowLeft' &&
            activeTag !== 'VIDEO') {
            event.preventDefault();
            lightboxSwiper.slidePrev();

        } else if (event.key === 'ArrowRight' &&
            activeTag !== 'VIDEO') {
            event.preventDefault();
            lightboxSwiper.slideNext();

        } else if (event.code === 'space' &&
            !['BUTTON', 'VIDEO', 'INPUT'].includes(activeTag)) {
            event.preventDefault();
            togglePause();

        } else if (event.key.toLowerCase() === 'f' &&
            activeTag !== 'INPUT' &&
            activeTag !== 'TEXTAREA') {
            event.preventDefault();
            toggleFullscreen();

        } else if (event.key === 'Tab') {
            var focusable = Array.prototype.slice.call(
                lb.querySelectorAll(
                    'button:not([disabled]), video[controls], [tabindex]:not([tabindex="-1"])'
                )
            ).filter(function (element) {
                return element.getClientRects().length > 0;
            });

            if (!focusable.length) return;

            var first = focusable[0];
            var last = focusable[focusable.length - 1];

            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last.focus();
            } else if (!event.shiftKey &&
                document.activeElement === last) {
                event.preventDefault();
                first.focus();
            }
        }
    });

    /* =====================================================
       20. FULLsCREEN BUTTON STATE
    ===================================================== */

    document.addEventListener('fullscreenchange', function () {
        setFullscreenIcon(!!document.fullscreenElement);
    });

    setPauseIcon(true);
    setFullscreenIcon(false);

})();