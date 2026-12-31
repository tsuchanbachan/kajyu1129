// ハンバーガー
$("#js-hamburger").click(function () {
  const isOpen = !$(this).hasClass("is-active");

  $(this).toggleClass("is-active", isOpen);
  $("#js-drawer").toggleClass("is-active", isOpen);
  $("#js-overlay").toggleClass("is-active", isOpen);
  $("body").toggleClass("is-drawer-open", isOpen);
});

/* リンクのクリックでもメニューを閉じる */
$(".p-drawer__body a, #js-overlay").click(function () {

  const $hamburger = $("#js-hamburger");

  if ($hamburger.hasClass("is-active")) {
    $hamburger.trigger("click");
  }
});

// -----------------------------
// 追従タブのボタン
const triggerArea = document.querySelector(".p-top-mv") || document.querySelector(".p-page-fv");
const fixedTab = document.querySelector(".p-tab");
const footer = document.querySelector(".p-footer");

if (triggerArea && fixedTab) {
  let hasPassedMv = false;
  let isFooterVisible = false;

  // SP判定
  const spMedia = window.matchMedia("(max-width: 767px)");

  // 追従タブの表示・非表示
  const updateTab = () => {
    fixedTab.classList.toggle(
      "is-visible",
      hasPassedMv && (!spMedia.matches || !isFooterVisible)
    );
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {

      // MVの通過判定
      if (entry.target === triggerArea) {
        hasPassedMv =
          !entry.isIntersecting && entry.boundingClientRect.bottom <= 0;
      }

      // フッターの表示判定
      if (entry.target === footer) {
        isFooterVisible = entry.isIntersecting;
      }
    });

    updateTab();
  });

  observer.observe(triggerArea);

  if (footer) {
    observer.observe(footer);
  }

  // SP・PCの切り替え時にも再判定
  spMedia.addEventListener("change", updateTab);
}

// トップページのメニュースライダー（swiper）
// -----------------------------------
const menuSlide = document.querySelector('.p-top-menu__slide');

if (document.querySelector(".p-top-mv") && menuSlide) {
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
}


// トップページ下部の流れるスライダー写真
// --------------------------------
const photoSlider = document.querySelector('.p-top-slider__swiper');

if (document.querySelector(".p-top-mv") && photoSlider) {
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


// 下層aboutページお店の様子：写真ギャラリー
// --------------------------------
const photosSlider = document.querySelector("#js-about-photos-swiper");
const photosMain = document.querySelector("#js-about-photos-main");
const photosMainPc = document.querySelector("#js-about-photos-main-pc");

if (photosSlider && photosMain && photosMainPc) {

  // サムネイルスライダー
  const photosSwiper = new Swiper(photosSlider, {
    slidesPerView: "auto",
    spaceBetween: 8,
    grabCursor: true,
    loop: true,
    centeredSlides: false,

    breakpoints: {
      768: {
        spaceBetween: 16,
        centeredSlides: true,
      },
    },
  });

  // サムネイルクリック時の画像切り替え
  const photosButtons = photosSlider.querySelectorAll(
    ".p-page-about-photos__button"
  );

  photosButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const img = button.querySelector("img");

      // メイン画像の切り替え
      photosMainPc.srcset = button.dataset.pc;
      photosMain.src = button.dataset.sp;
      photosMain.alt = img.alt;

      // 選択状態の更新
      photosButtons.forEach((item) => {
        item.setAttribute("aria-pressed", "false");
      });

      button.setAttribute("aria-pressed", "true");
    });
  });
}