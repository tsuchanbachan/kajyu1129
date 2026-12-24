// ハンバーガー
$("#js-hamburger").click(function () {
  const isOpen = !$(this).hasClass("is-active");

  $(this).toggleClass("is-active", isOpen);
  $("#js-drawer").toggleClass("is-active", isOpen);
  $("#js-overlay").toggleClass("is-active", isOpen);
  $("body").toggleClass("is-drawer-open", isOpen);
});

/* リンクのクリックでもメニューを閉じる */
$(".p-drawer__body a, #js-overlay").click(function () {2400

  const $hamburger = $("#js-hamburger");

  if ($hamburger.hasClass("is-active")) {
    $hamburger.trigger("click");
  }
});

// 追従タブのボタン
const topMv = document.querySelector(".p-top-mv");
const fixedTab = document.querySelector(".p-tab");

if (topMv && fixedTab) {
  const observer = new IntersectionObserver(([entry]) => {
    const hasPassedMv =
      !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;

    fixedTab.classList.toggle("is-visible", hasPassedMv);
  });

  observer.observe(topMv);
}

// トップページのメニュースライダー（swiper）
// -----------------------------------
const menuSlide = document.querySelector('.p-top-menu__slide');

// const swiper = new Swiper('.swiper', {
const menuSwiper = new Swiper(menuSlide.querySelector('.swiper'), {
  // スライドの表示枚数
  slidesPerView: "auto",
  spaceBetween: 20,
  breakpoints: {
    // スライドの表示　768px以上の場合
    768: {
      // slidesPerView: 1.5,
      spaceBetween: 40,
    },
  },

  loop: true,

  // ページネーション（枚数表示）
  pagination: {
    el: menuSlide.querySelector(".swiper-pagination"),
    type: "fraction", // 枚数表示
  },

  // 前後の矢印
  navigation: {
    prevEl: menuSlide.querySelector(".p-top-menu__prev"),
    nextEl: menuSlide.querySelector(".p-top-menu__next"),
    // Swiper 12系のデフォルトSVGを追加しない
    addIcons: false,
  },
});


// トップページ下部の流れるスライダー写真
// --------------------------------
const photoSlider = document.querySelector('.p-top-slider__swiper');

if (photoSlider) {
  const photoWrapper = photoSlider.querySelector('.swiper-wrapper');
  const originalSlides = [...photoWrapper.children];

  // 広い画面でもループできるように、写真をもう1セット追加
  originalSlides.forEach((slide) => {
    const copy = slide.cloneNode(true);

    copy.setAttribute('aria-hidden', 'true');
    photoWrapper.appendChild(copy);
  });

  const photoSwiper = new Swiper(photoSlider, {
    slidesPerView: 'auto',
    spaceBetween: 0,
    loop: true,

    // 写真1枚分を移動する時間
    speed: 15000,

    breakpoints: {
      768: {
        speed: 43000,
      },
    },
    autoplay: {
      delay: 0,
      disableOnInteraction: false,
      pauseOnMouseEnter: false,
    },

    // 自動で流す表示として使用
    allowTouchMove: false,
  });
}

