document.addEventListener('DOMContentLoaded', () => {
    
    // Check if Swiper is loaded
    if (typeof Swiper === 'undefined') {
        console.error('swiper is not loaded');
        return;
    }

    const actionSwiper = new Swiper('.actionSwiper', {
        // Responsive breakpoints
        slidesPerView: 2, // Default for Smallest Screens
        spaceBetween: 10,
        loop: true,
        
        breakpoints: {
            // Tablet
            576: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            // Small Desktop
            768: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            // Large Desktop
            1024: {
                slidesPerView: 4,
                spaceBetween: 25
            },
            // Extra Large
            1400: {
                slidesPerView: 5,
                spaceBetween: 25
            }
        },

        // Navigation
        navigation: {
            nextEl: '.swiper-next-action',
            prevEl: '.swiper-prev-action',
        },
    });

    // Initialize Romance Swiper
const romanceSwiper = new Swiper('.romanceSwiper', {
     slidesPerView: 2, // Default for Smallest Screens
        spaceBetween: 10,
         loop: true,
        
        breakpoints: {
            // Tablet
            576: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            // Small Desktop
            768: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            // Large Desktop
            1024: {
                slidesPerView: 4,
                spaceBetween: 25
            },
            // Extra Large
            1400: {
                slidesPerView: 5,
                spaceBetween: 25
            }
        },

        // Navigation
        navigation: {
            nextEl: '.swiper-next-action',
            prevEl: '.swiper-prev-action',
        },
         grabCursor: true,
    freeMode: { enabled: true, Sticky: false },
});

const thrillerSwiper = new Swiper('.thrillerSwiper', {
   slidesPerView: 2, // Default for Smallest Screens
        spaceBetween: 10,
         loop: true,
        
        breakpoints: {
            // Tablet
            576: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            // Small Desktop
            768: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            // Large Desktop
            1024: {
                slidesPerView: 4,
                spaceBetween: 25
            },
            // Extra Large
            1400: {
                slidesPerView: 5,
                spaceBetween: 25
            }
        },

        // Navigation
        navigation: {
            nextEl: '.swiper-next-action',
            prevEl: '.swiper-prev-action',
        },
         grabCursor: true,
    freeMode: { enabled: true, Sticky: false },
});

// --- Adventure Slider ---
const adventureSwiper = new Swiper('.adventureSwiper', {
    loop: true, // INFINITE LOOP
    slidesPerView: 2,
    spaceBetween: 10,
   breakpoints: {
            // Tablet
            576: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            // Small Desktop
            768: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            // Large Desktop
            1024: {
                slidesPerView: 4,
                spaceBetween: 25
            },
            // Extra Large
            1400: {
                slidesPerView: 5,
                spaceBetween: 25
            }
        },

        // Navigation
        navigation: {
            nextEl: '.swiper-next-action',
            prevEl: '.swiper-prev-action',
        },
    grabCursor: true,
    freeMode: { enabled: true, Sticky: false },
});

// --- Horror Slider ---
const horrorSwiper = new Swiper('.horrorSwiper', {
    loop: true, // INFINITE LOOP
    slidesPerView: 2,
    spaceBetween: 10,
   breakpoints: {
            // Tablet
            576: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            // Small Desktop
            768: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            // Large Desktop
            1024: {
                slidesPerView: 4,
                spaceBetween: 25
            },
            // Extra Large
            1400: {
                slidesPerView: 5,
                spaceBetween: 25
            }
        },

        // Navigation
        navigation: {
            nextEl: '.swiper-next-action',
            prevEl: '.swiper-prev-action',
        },
    grabCursor: true,
    freeMode: { enabled: true, Sticky: false },
});

// --- Indie Slider ---
const indieSwiper = new Swiper('.indieSwiper', {
      loop: true, // INFINITE LOOP
    slidesPerView: 2,
    spaceBetween: 10,
   breakpoints: {
            // Tablet
            576: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            // Small Desktop
            768: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            // Large Desktop
            1024: {
                slidesPerView: 4,
                spaceBetween: 25
            },
            // Extra Large
            1400: {
                slidesPerView: 5,
                spaceBetween: 25
            }
        },

        // Navigation
        navigation: {
            nextEl: '.swiper-next-action',
            prevEl: '.swiper-prev-action',
        },
    grabCursor: true,
    freeMode: { enabled: true, Sticky: false },
});

// --- TV Shows Slider ---
const tvshowsSwiper = new Swiper('.tvshowsSwiper', {
   loop: true, // INFINITE LOOP
    slidesPerView: 2,
    spaceBetween: 10,
   breakpoints: {
            // Tablet
            576: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            // Small Desktop
            768: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            // Large Desktop
            1024: {
                slidesPerView: 4,
                spaceBetween: 25
            },
            // Extra Large
            1400: {
                slidesPerView: 5,
                spaceBetween: 25
            }
        },

        // Navigation
        navigation: {
            nextEl: '.swiper-next-action',
            prevEl: '.swiper-prev-action',
        },
    grabCursor: true,
    freeMode: { enabled: true, Sticky: false },
});

// --- Animated Slider ---
const animatedSwiper = new Swiper('.animatedSwiper', {
    loop: true, // INFINITE LOOP
    slidesPerView: 2,
    spaceBetween: 10,
   breakpoints: {
            // Tablet
            576: {
                slidesPerView: 2,
                spaceBetween: 15
            },
            // Small Desktop
            768: {
                slidesPerView: 3,
                spaceBetween: 20
            },
            // Large Desktop
            1024: {
                slidesPerView: 4,
                spaceBetween: 25
            },
            // Extra Large
            1400: {
                slidesPerView: 5,
                spaceBetween: 25
            }
        },

        // Navigation
        navigation: {
            nextEl: '.swiper-next-action',
            prevEl: '.swiper-prev-action',
        },
    grabCursor: true,
    freeMode: { enabled: true, Sticky: false },
});

});

