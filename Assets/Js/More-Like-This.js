 const moreLikeThisSwiper = new Swiper('.moreLikeThisswiper', {
    loop: true,
    slidesPerView: 2,
    spaceBetween: 18,
    lazy: {
      loadPrevNext: true,
    },
    loop: true,
    navigation: {
      nextEl: '.cx-more-Swiper .swiper-button-next',
      prevEl: '.cx-more-Swiper .swiper-button-prev',
    },
      breakpoints: {
      480:  { slidesPerView: 2.4, spaceBetween: 18 },
      768:  { slidesPerView: 3.4, spaceBetween: 20 },
      992:  { slidesPerView: 4.4, spaceBetween: 22 },
      1200: { slidesPerView: 5.2, spaceBetween: 24 },
    },
  });





const gifSwiper = new Swiper('.cx-gif-swiper', {
    slidesPerView: 3,
    spaceBetween: 20,
    watchOverflow: true,
 lazy: {
      loadPrevNext: true,
    },
    loop: true,
    pagination: {
        el: '.cx-gif-pagination',
        clickable: true
    },

    navigation: {
        nextEl: '.cx-gif-next',
        prevEl: '.cx-gif-prev'
    },

    breakpoints: {
        0: {
            slidesPerView: 1,
            spaceBetween: 12
        },

        480: {
            slidesPerView: 1,
            spaceBetween: 14
        },

        768: {
            slidesPerView: 2,
            spaceBetween: 18
        },

        1024: {
            slidesPerView: 2,
            spaceBetween: 20
        },

        1200: {
            slidesPerView: 3,
            spaceBetween: 22
        }
    }
});
