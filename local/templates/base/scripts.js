// burn gtag, burn

var ymid = "4469134";
var gtcallback = function () {
  if (typeof url != "undefined") {
    window.location = url;
  }
};
window.feedback = function (formname) {
  try {
    window.ym(ymid, "reachGoal", "form" + formname);
  } catch (e) {
    console.warn(e.message);
  }
};
//куки
console.log("base");
function setCookie(name, value, days) {
  const date = new Date();
  date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
  document.cookie = `${name}=${value};expires=${date.toUTCString()};path=/`;
}

function getCookie(name) {
  const cookieName = name + "=";
  return (
    document.cookie
      .split(";")
      .find((c) => c.trim().startsWith(cookieName))
      ?.split("=")[1] || ""
  );
}
document.addEventListener("DOMContentLoaded", function () {
  const banner = document.querySelector(".cookie-banner");

  if (getCookie("cookieConsent") === "accepted") {
    banner.style.display = "none"; // Убедимся, что баннер скрыт
  } else {
    banner.style.display = "flex"; // Или 'block', в зависимости от макета
  }

  document.querySelector(".cookie-btn").addEventListener("click", function () {
    setCookie("cookieConsent", "accepted", 365);
    banner.style.display = "none";
  });
});

//

document.addEventListener("DOMContentLoaded", function () {
  var tels = document.querySelectorAll('a[href^="tel"]');
  var ctels = tels.length;
  for (var i = 0; i < ctels; i++) {
    tels[i].addEventListener("click", function () {
      try {
        window.ga("send", "event", "phone", "click");
      } catch (e) {
        console.warn(e.message);
      }

      try {
        window.ym(ymid, "reachGoal", "PhoneClick");
      } catch (e) {
        console.warn(e.message);
      }
    });
  }

  let nofocusModals = document.querySelectorAll(
    "[data-micromodal-trigger-nofocus]"
  );
  [...nofocusModals].forEach((btn) => {
    btn.addEventListener("click", function () {
      window.MicroModal.show(btn.dataset.micromodalTriggerNofocus, {
        disableFocus: true,
        disableScroll: true,
        awaitCloseAnimation: true,
      });
    });
  });

  let inModalBtns = document.querySelectorAll(
    ".modal [data-micromodal-trigger-nofocus], .modal [data-micromodal-trigger]"
  );
  [...inModalBtns].forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      e.preventDefault();
      window.MicroModal.close();
      window.MicroModal.show(
        btn.dataset.micromodalTriggerNofocus || btn.dataset.micromodalTrigger,
        {
          disableScroll: true,
          awaitCloseAnimation: true,
        }
      );
    });
  });

  document.addEventListener("click", function (e) {
    // Проверяем, был ли клик по .header-submenu__link внутри .header-v .header-submenu
    const clickedLink = e.target.closest(
      ".header-v .header-submenu .header-submenu__link"
    );

    if (!clickedLink) return; // Если клик не по нужной ссылке — выходим

    if (!mobileModalMenuLinks[clickedLink.attributes.href.value]) return;

    let submenuWrapper = document.querySelector(".header-submenu__wrapper");

    e.preventDefault();

    window.MicroModal.close();
    const modalBox = document.querySelector(
      "#modal-mobile-menu .ajax-modal-box"
    );
    let linkItems = "";

    modalBox.innerHTML = `
    <div>
      ${mobileModalMenuLinks[clickedLink.attributes.href.value].img}
      <a class="mt-none" href="${clickedLink.attributes.href.value}">
        <b>${mobileModalMenuLinks[clickedLink.attributes.href.value].header}</b>
      </a>                    
    </div>
  `;

    Object.values(
      mobileModalMenuLinks[clickedLink.attributes.href.value].links
    ).forEach((link) => {
      linkItems += `
      <li class="header-menu__subservices-item mt-xs">
        <a itemprop="url" href="${link.link}" class="no-border text-lower multi-line">${link.name}</a>
      </li>
    `;
    });

    modalBox.innerHTML += `<ul class="header-menu__subservices">${linkItems}</ul>`;

    window.MicroModal.show("modal-mobile-menu");
  });

  let clip = document.getElementsByClassName("clip-resize");
  if (window.innerWidth <= 676) {
    clip[0].width = window.innerWidth;
    clip[0].height = window.innerHeight;
  }
});

function adjustSliderHeight() {
  const sliderContainer = document.querySelector(".about-achiemvment__wrapper");
  const activeSlide = document.querySelector(".swiper-slide-active");
  const nextSlide = activeSlide.nextElementSibling;
  const nextNextSlide = nextSlide ? nextSlide.nextElementSibling : null;

  let maxHeight = activeSlide.offsetHeight;

  // Сравниваем высоту активного слайда и двух следующих
  if (nextSlide) {
    maxHeight = Math.max(maxHeight, nextSlide.offsetHeight);
  }

  if (nextNextSlide) {
    maxHeight = Math.max(maxHeight, nextNextSlide.offsetHeight);
  }

  sliderContainer.style.height = maxHeight + "px";
}

// Вызываем функцию при загрузке, изменении размера экрана и переключении слайдов
window.addEventListener("load", adjustSliderHeight);
window.addEventListener("resize", adjustSliderHeight);

setTimeout(function () {
  document.querySelector(".floors__preloader").style.opacity = 0;
}, 3000);

//
// navigator.serviceWorker.register('/sw.js', {
//     scope: './'
// });
