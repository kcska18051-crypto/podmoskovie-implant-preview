document.addEventListener("DOMContentLoaded", (event) => {
  /* Константы */

  let isDesktop; /* т.е. не смартфон, а любой десктоп */

  function initGlobalConstant() {
    isDesktop = window.matchMedia("(min-width: 740px)").matches;
  }

  /* При открытии страницы */
  initGlobalConstant();

  const sedatsiyaPage = document.querySelector(".page--anesthesia-v2");

  /* При ресайзе страницы */
  window.addEventListener("resize", initGlobalConstant);

  /* Аккордеон */

  const accordionHandler = document.querySelectorAll(".accordion__handler");

  accordionHandler.forEach((item) => {
    item.addEventListener("click", (event) => {
      const accordionItem = event.currentTarget.closest(".accordion__item");
      accordionItem.classList.toggle("accordion__item--expanded");
    });
  });

  /* Аккордеон в tariffs */

  const tariffsHandler = document.querySelectorAll(".tariffs__handler");

  tariffsHandler.forEach((item) => {
    item.addEventListener("click", (event) => {
      const tariffsItem = event.currentTarget.closest(".tariffs__item");
      tariffsItem.classList.toggle("tariffs__item--expanded");
    });
  });

  /* Сравнение видов анестезии на странице седации */

  if (sedatsiyaPage) {
    const comparisonToggle = sedatsiyaPage.querySelector(".ac-toggle");
    const comparisonDetails = sedatsiyaPage.querySelector(".ac-details");

    if (comparisonToggle && comparisonDetails) {
      const comparisonLabel = comparisonToggle.querySelector(".ac-toggle-label");
      const comparisonCount = comparisonToggle.querySelector(".ac-toggle-count");
      const comparisonArrow = comparisonToggle.querySelector(".ac-toggle-arrow");
      const collapsedCount = comparisonCount.textContent;

      comparisonToggle.addEventListener("click", () => {
        const shouldExpand = comparisonDetails.hidden;

        comparisonDetails.hidden = !shouldExpand;
        comparisonToggle.setAttribute("aria-expanded", String(shouldExpand));
        comparisonLabel.textContent = shouldExpand
          ? "Свернуть подробное сравнение"
          : "Показать подробное сравнение";
        comparisonCount.textContent = shouldExpand
          ? "все разделы открыты"
          : collapsedCount;
        comparisonArrow.textContent = shouldExpand ? "↑" : "↓";
      });
    }
  }

  /* Аккордеон в answer */

  const answerHandler = document.querySelectorAll(".answers__handler");

  answerHandler.forEach((item, index) => {
    const answersItem = item.closest(".answers__item");
    const answers = item.closest(".answers");
    const dropdown = answersItem.querySelector(".answers__dropdown");
    const isSedatsiyaFaq = Boolean(sedatsiyaPage && sedatsiyaPage.contains(item));

    if (isSedatsiyaFaq && dropdown) {
      const buttonId = `sedatsiya-faq-button-${index + 1}`;
      const dropdownId = `sedatsiya-faq-answer-${index + 1}`;

      item.id = buttonId;
      item.setAttribute("aria-controls", dropdownId);
      item.setAttribute("aria-expanded", "false");
      dropdown.id = dropdownId;
      dropdown.setAttribute("role", "region");
      dropdown.setAttribute("aria-labelledby", buttonId);
      dropdown.setAttribute("aria-hidden", "true");
    }

    item.addEventListener("click", (event) => {
      if (!isSedatsiyaFaq) {
        answersItem.classList.toggle("answers__item--expanded");
        return;
      }

      const shouldExpand = !answersItem.classList.contains("answers__item--expanded");

      answers.querySelectorAll(".answers__item").forEach((sibling) => {
        sibling.classList.remove("answers__item--expanded");
        sibling.querySelector(".answers__handler")?.setAttribute("aria-expanded", "false");
        sibling.querySelector(".answers__dropdown")?.setAttribute("aria-hidden", "true");
      });

      if (shouldExpand) {
        answersItem.classList.add("answers__item--expanded");
        item.setAttribute("aria-expanded", "true");
        dropdown.setAttribute("aria-hidden", "false");
      }
    });
  });

   /* Аккордеон на странице "Отбелевание" */

  const whiteningHandler = document.querySelectorAll(".extract-card__handler");

  whiteningHandler.forEach((item) => {
    item.addEventListener("click", (event) => {
      const whiteningItem = event.currentTarget.closest(".extract-card");
      whiteningItem.classList.toggle("extract-card--open");
    })
  })

  /* Аккордеон в branches */

  const branchesHandler = document.querySelectorAll(".branches__handler");

  branchesHandler.forEach((item) => {
    item.addEventListener("click", (event) => {
      if (!isDesktop) {
        event.preventDefault();
      }
      const branchesItem = event.currentTarget.closest(".branches__item");
      branchesItem.classList.toggle("branches__item--expanded");
    });
  });

  /* Аккордеон в setup */

  const setupHandler = document.querySelectorAll(
    ".setup__handler, .setup__icon-handler",
  );

  setupHandler.forEach((item) => {
    item.addEventListener("click", (event) => {
      if (!isDesktop) {
        event.preventDefault();
      }
      const setupItem = event.currentTarget.closest(".setup__item");
      setupItem.classList.toggle("setup__item--expanded");
    });
  });

  /* Инициализация Swiper`ов */

  let swiperInstances = [];

  function initSwipers() {
    /* Свайпер нужен только на смартфонах */
    if (!isDesktop) {
      if (swiperInstances.length === 0) {
        document
          .querySelectorAll(".swiper--js-init-department")
          .forEach((element, index) => {
            const swiper = new Swiper(element, {
              slidesPerView: 1,
              slidesPerGroup: 1,
              autoHeight: false,
              spaceBetween: 15,
              pagination: {
                el: element.querySelector(".swiper-pagination"),
                type: "fraction",
              },
              navigation: {
                nextEl: element.querySelector(".swiper-button-next"),
                prevEl: element.querySelector(".swiper-button-prev"),
              },
              breakpoints: {
                570: {
                  slidesPerView: 2,
                  slidesPerGroup: 2,
                },
              },
            });
            swiperInstances.push(swiper); // Store swiper instance
          });
      }
    } else {
      if (swiperInstances.length > 0) {
        swiperInstances.forEach((swiper) => swiper.destroy(true, true));
        swiperInstances = []; // Clear swiper instances
      }
    }
  }

  /* При открытии страницы */
  initSwipers();

  /* При ресайзе страницы */
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(initSwipers, 1000);
  });

  /* Свайпер для галлереи */

  new Swiper(".swiper--js-init-gallery", {
    slidesPerView: 1,
    slidesPerGroup: 1,
    autoHeight: false,
    spaceBetween: 15,
    pagination: {
      el: ".swiper-pagination",
      type: "fraction",
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  new Swiper(".swiper--js-init-reviews", {
    slidesPerView: 3,
    slidesPerGroup: 3,
    autoHeight: false,
    spaceBetween: 15,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      0: {
        slidesPerView: 1,
        slidesPerGroup: 1,
      },
      768: {
        slidesPerView: 2,
        slidesPerGroup: 2,
      },
      1024: {
        slidesPerView: 3,
        slidesPerGroup: 3,
      },
    },
  });

  /* Свайпер для образования */

  new Swiper(".swiper--js-init-education", {
    slidesPerView: 1,
    slidesPerGroup: 1,
    autoHeight: true,
    spaceBetween: 15,
    scrollbar: {
      el: ".swiper-scrollbar",
      draggable: true, // Enables clicking on pagination bullets
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      500: {
        slidesPerView: 2,
        slidesPerGroup: 2,
      },
      768: {
        slidesPerView: "auto",
        slidesPerGroup: 2,
        autoHeight: false,
      },
    },
  });

  /* Свайпер для оборудования */

  new Swiper(".swiper--js-init-equipment", {
    slidesPerView: 1,
    slidesPerGroup: 1,
    autoHeight: true,
    spaceBetween: 0,
    pagination: {
      el: ".swiper-pagination",
      type: "fraction",
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      768: {
        autoHeight: false,
      },
    },
  });

  /* Свайпер для фидбека */

  new Swiper(".swiper--js-init-feedback", {
    slidesPerView: 1,
    slidesPerGroup: 1,
    autoHeight: true,
    spaceBetween: 15,
    pagination: {
      el: ".swiper-pagination",
      type: "fraction",
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      768: {
        autoHeight: false,
      },
    },
  });

  /* Свайпер "Команда врачей" */

  new Swiper(".swiper--js-init-team", {
    slidesPerView: 1,
    slidesPerGroup: 1,
    autoHeight: true,
    spaceBetween: 20,
    pagination: false,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  /* Свайпер случаев клинических */
  new Swiper(".fotorama-slider", {
    slidesPerGroup: 1,
    slidesPerView: 1,
    allowTouchMove: false,
    autoHeight: true,
    pagination: {
      el: ".fotorama-slider__biathlon",
      type: "bullets",
      clickable: false,
    },
    navigation: {
      nextEl: ".fotorama-slider__arrow--next",
      prevEl: ".fotorama-slider__arrow--prev"
    },
    breakpoints: {
      768: {
       autoHeight: true,    
      }
    }
  });

  /* Свайпер для докторов на главной */
  new Swiper(".swiper--js-init-doctors-main", {
    slidesPerView: 5,
    slidesPerGroup: 5,
    spaceBetween: 15,
    pagination: {
      el: ".swiper-pagination",
      type: "bullets",
      clickable: true,
    },
    navigation: {
      nextEl: ".doctor-button-next",
      prevEl: ".doctor-button-prev",
    },
    breakpoints: {
      1024: {
        slidesPerView: 5,
        slidesPerGroup: 5,
      },
      768: {
        slidesPerView: 3,
        slidesPerGroup: 3,
      },
      320: {
        slidesPerView: 1,
        slidesPerGroup: 1,
        autoHeight: false,
      },
    },
  });

  /* Слайдер историй на главной */
  new Swiper(".cases-of-history", {
    slidesPerView: 3,
    slidesPerGroup: 3,
    // autoHeight: true,
    spaceBetween: 20,
    navigation: {
      nextEl: ".cases-button-next",
      prevEl: ".cases-button-prev",
    },
    breakpoints: {
      320: {
        slidesPerView: 1,
        slidesPerGroup: 1,
        pagination: {
          el: ".swiper-pagination-cases",
          type: "fraction",
        },
      },
      768: {
        slidesPerView: 2,
        slidesPerGroup: 2,
        pagination: {
          enabled: false,
        },
      },
      1024: {
        slidesPerView: 3,
        slidesPerGroup: 3,
      },
    },
  });

  /* Карточки */
  const cards = document.querySelectorAll(".navigator__card-content");

  cards.forEach(card => {
      card.addEventListener("click", () => {
          card.classList.toggle("is-flipped")
      });
  })

  function updateImagesForDevice() {
    const isMobile = window.innerWidth < 480;

    document.querySelectorAll(".slide-img").forEach((img) => {
      const newSrc = isMobile ? img.dataset.mobile : img.dataset.desktop;
      if (img.src.indexOf(newSrc) === -1) {
        img.src = newSrc;
      }
    });
  }

  window.addEventListener("load", updateImagesForDevice);
  window.addEventListener("resize", updateImagesForDevice);

  const baseBreakpoints = {
    1200: { slidesPerView: 2.2 },
    768: { slidesPerView: 2 },
    480: { slidesPerView: 2 },
    0: { slidesPerView: 1.4 },
  };

  // Слайдер 1
  new Swiper(".all-on-4-slider", {
    loop: true,
    speed: 1200,
    spaceBetween: 20,
    effect: "slide",
    breakpoints: baseBreakpoints,
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
  });

  /* Pins (табы) */

  document.querySelectorAll(".pins__tab").forEach((tab) => {
    tab.addEventListener("click", function () {
      const tabsContainer = tab.closest(".pins");
      const tabSiblings = Array.from(
        tabsContainer.querySelectorAll(".pins__tab"),
      );
      const tabIndex = tabSiblings.indexOf(tab);

      /* Закладки */
      const currentTab = tabsContainer.querySelector(".pins__tab--current");
      currentTab.classList.remove("pins__tab--current");
      tab.classList.add("pins__tab--current");

      /* Тельца */
      const currentBody = tabsContainer.querySelector(".pins__item--current");
      currentBody.classList.remove("pins__item--current");
      const newBody = tabsContainer.querySelectorAll(".pins__item")[tabIndex];
      newBody.classList.add("pins__item--current");
    });
  });

  /* team-preview (табы) */

  document.querySelectorAll(".team-preview__handler").forEach((tab) => {
    tab.addEventListener("click", function () {
      const tabsContainer = tab.closest(".team-preview");
      const tabSiblings = Array.from(
        tabsContainer.querySelectorAll(".team-preview__handler"),
      );
      const tabIndex = tabSiblings.indexOf(tab);

      /* Закладки */
      const currentTab = tabsContainer.querySelector(
        ".team-preview__handler--current",
      );
      currentTab.classList.remove("team-preview__handler--current");
      tab.classList.add("team-preview__handler--current");

      /* Тельца */
      const currentBody = tabsContainer.querySelector(
        ".team-preview__item--current",
      );
      currentBody.classList.remove("team-preview__item--current");
      const newBody = tabsContainer.querySelectorAll(".team-preview__item")[
        tabIndex
      ];
      newBody.classList.add("team-preview__item--current");
    });
  });

  /* Форма */

  /* Уведомления */
  document.querySelectorAll(".alert").forEach(function (alert) {
    alert.addEventListener("click", function () {
      alert.style.display = "none";
    });
  });

  document.addEventListener("keyup", function (event) {
    if (event.keyCode === 27) {
      document.querySelectorAll(".alert").forEach(function (alert) {
        alert.style.display = "none";
      });
    }
  });

  /* Сама форма */
  document.querySelectorAll("[data-js-form]").forEach(function (form) {
    const subscriptionInputs = form.querySelectorAll(".input, .choice");
    const subscriptionSubmit = form.querySelector("[data-js-submit]");
    const subscriptionSuccessAlert = document.querySelector(
      "[data-js-alert-success]",
    );
    const subscriptionFailureAlert = document.querySelector(
      "[data-js-alert-failure]",
    );

    /* Состояния инпутов (на время отправки формы инпуты должны блокироваться) */
    function disableSubscriptionInputs() {
      subscriptionInputs.forEach((input) => {
        input
          .querySelector(".input__widget, .choice__widget")
          .setAttribute("disabled", "disabled");
      });
    }

    function enableSubscriptionInputs() {
      subscriptionInputs.forEach((input) => {
        input
          .querySelector(".input__widget, .choice__widget")
          .removeAttribute("disabled");
      });
    }

    /* Очистка инпутов (после успешной отправки форму должны очищаться) */
    function cleanSubscriptionInputs() {
      subscriptionInputs.forEach((input) => {
        /* Есть три варианта инпутов: */

        // 1) Текстовые инпуты внутри компонента .input (это всё, что не тег <select>):
        const textInputs = input.querySelector(".input__widget:not(select)");
        if (textInputs) {
          textInputs.value = "";
        }

        // 2) <select> внутри .input
        const selects = input.querySelector("select.input__widget");
        if (selects) {
          const placeholderOption = Array.from(selects.options).find(
            (option) => option.getAttribute("value") === "placeholder",
          );
          if (placeholderOption) {
            selects.value = placeholderOption.value;
            input.classList.add("input--placeholder-is-chosen");
          }
        }

        // 3) .choice__widget
        const choices = input.querySelector(".choice__widget");
        if (choices) {
          choices.checked = false;
        }
      });
    }

    /* Состояния кнопки */
    function changeSubmitStateToLoading() {
      subscriptionSubmit.classList.add("button--loading");
      subscriptionSubmit.setAttribute("disabled", "disabled");
    }

    function changeSubmitStateToSuccess() {
      subscriptionSubmit.classList.remove("button--loading");
      subscriptionSubmit.classList.add("button--success");
      subscriptionSubmit.setAttribute("disabled", "disabled");
    }

    function changeSubmitStateToFailure() {
      subscriptionSubmit.classList.remove("button--loading");
      subscriptionSubmit.classList.add("button--warning");
      subscriptionSubmit.setAttribute("disabled", "disabled");
    }

    function changeSubmitStateToPristine() {
      subscriptionSubmit.classList.remove(
        "button--loading",
        "button--success",
        "button--warning",
      );
      subscriptionSubmit.removeAttribute("disabled");
    }

    /* Если пользователь начал взаимодействовать с инпутами, то убираем уведомления с прошлой попытки отправки: */
    subscriptionInputs.forEach((input) =>
      input.addEventListener("input", () => {
        subscriptionFailureAlert.style.display = "none";
      }),
    );

    /* Отправка */
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      /* Если с прошлой попытки висит уведомление об ошибке: */
      subscriptionFailureAlert.style.display = "none";

      /* Начинаем отправку данных, для начала блокируем форму */
      // disableSubscriptionInputs();
      changeSubmitStateToLoading();

      /* Представим, что 3000ms отправляем данные */
      setTimeout(function () {
        /* ... дальше развилка, пусть для примера будет рандом 50/50: */

        // Если данные успешно отправлены

        // grecaptcha.execute('6LeMEWQqAAAAAAK_yPCiQvJqI0T7f1pMkUMCLYkl', {action: 'submit'}).then(function(token) {
        grecaptcha
          .execute("6Ld_KZcrAAAAAOAQaisIFnuLHEDZzLfMeL6hBqN-", {
            action: "submit",
          })
          .then(function (token) {
            var formData =
              $(form).serialize() + "&g-recaptcha-response=" + token; // Добавляем токен к данным формы

            console.log(formData);

            $.ajax({
              type: "POST",
              url: "/ajax/doctorsFormSubmit.php", // Укажите путь к вашему PHP-файлу
              data: formData,
              success: function (response) {
                // $('#response').html(response); // Отображаем ответ от сервера
                // показываем зелёное уведомление:

                let responseDecoded = JSON.parse(response);

                // console.log(responseDecoded.result);
                console.log(response);
                if (responseDecoded.result) {
                  subscriptionSuccessAlert.style.display = "block";

                  // показываем галочку на кнопке:
                  changeSubmitStateToSuccess();

                  // и то и другое на 4.5 секунды:
                  setTimeout(function () {
                    subscriptionSuccessAlert.style.display = "none";
                    changeSubmitStateToPristine();
                    enableSubscriptionInputs();

                    //и очищаем форму:
                    cleanSubscriptionInputs();
                  }, 4500);
                } else {
                  // показываем красное уведомление
                  subscriptionFailureAlert.style.display = "block";

                  // Показываем восклицательный знак на кнопке:
                  changeSubmitStateToFailure();

                  // В данном случае всего 2 секунды, чтобы пользователь мог быстро вернуться к работе с формой.
                  // Уведомление в этом случае НЕ убираем -- пусть висит, пока пользователь не увидит и явно не закроет, или не начнёт заново заполнять форму / попытается отправить:
                  setTimeout(function () {
                    changeSubmitStateToPristine();
                    enableSubscriptionInputs();
                  }, 2000);
                }
              },
              error: function (xhr, status, error) {
                // показываем красное уведомление
                subscriptionFailureAlert.style.display = "block";

                // Показываем восклицательный знак на кнопке:
                changeSubmitStateToFailure();

                // В данном случае всего 2 секунды, чтобы пользователь мог быстро вернуться к работе с формой.
                // Уведомление в этом случае НЕ убираем -- пусть висит, пока пользователь не увидит и явно не закроет, или не начнёт заново заполнять форму / попытается отправить:
                setTimeout(function () {
                  changeSubmitStateToPristine();
                  enableSubscriptionInputs();
                }, 2000);
              },
            });
          });

        if (Math.random() < 0.5) {
          // // показываем зелёное уведомление:
          // subscriptionSuccessAlert.style.display = 'block';
          //
          // // показываем галочку на кнопке:
          // changeSubmitStateToSuccess();
          //
          // // и то и другое на 4.5 секунды:
          // setTimeout(function () {
          //     subscriptionSuccessAlert.style.display = 'none';
          //     changeSubmitStateToPristine();
          //     enableSubscriptionInputs();
          //
          //     //и очищаем форму:
          //     cleanSubscriptionInputs();
          // }, 4500);
        }

        // Если произошла ошибка
        else {
          // // показываем красное уведомление
          // subscriptionFailureAlert.style.display = 'block';
          //
          // // Показываем восклицательный знак на кнопке:
          // changeSubmitStateToFailure();
          //
          // // В данном случае всего 2 секунды, чтобы пользователь мог быстро вернуться к работе с формой.
          // // Уведомление в этом случае НЕ убираем -- пусть висит, пока пользователь не увидит и явно не закроет, или не начнёт заново заполнять форму / попытается отправить:
          // setTimeout(function () {
          //     changeSubmitStateToPristine();
          //     enableSubscriptionInputs();
          // }, 2000);
        }
      }, 3000);
    });
  });

  /* Параллакс счётчиков */
  /* https://dev.to/clementgaudiniere/create-a-parallax-effect-when-the-mouse-moves-3km0 */

  function parallax(event) {
    this.querySelectorAll(".counters__item").forEach((shift) => {
      if (isDesktop) {
        const factor = shift.getAttribute("data-factor");

        const x = (event.clientX / window.innerWidth) * 2 - 1;
        const y = (event.clientY / window.innerHeight) * 2 - 1;

        shift.style.transform = `translateX(${x * factor}px) translateY(${y * factor}px)`;
      }
    });
  }

  document.addEventListener("mousemove", parallax);

  /* Параллакс имплантов */

  /* Изначальный скрипт (для простоты понимания) выглядел так:
        function updateParallax() {
            const windowHeight = window.innerHeight;
            screwItems.forEach(item => {
                const rect = item.getBoundingClientRect();
                    const reverseProgress = 1 - scrollProgress;
                    const factor = parseFloat(item.dataset.factor) || 1;
                    const translateY = 120 * reverseProgress * factor;
                    item.style.transform = `translateY(${translateY}px)`;
                }
            });
        }

    */

  /* Версия с более крутыми анимациями (задержками) сгенерированная ИИ: */

  if (isDesktop) {
    const screwItems = document.querySelectorAll(".screws__item");

    // Храним текущие и целевые значения translateY, а также последнее известное значение targetY
    const itemStates = Array.from(screwItems).map((item) => ({
      element: item,
      currentY: 120, // Инициализируем на максимальное смещение
      targetY: 120, // Инициализируем на максимальное смещение
      lastKnownTargetY: 120, // Храним последнее известное значение targetY
    }));

    // Коэффициент интерполяции
    const lerpFactor = 0.05;
    // Порог для остановки обновления
    const threshold = 0.01;
    let isAnimating = false;

    // Функция для обновления параллакса
    function updateParallax() {
      const windowHeight = window.innerHeight;
      let isAnyVisible = false;

      screwItems.forEach((item, index) => {
        const rect = item.getBoundingClientRect();
        // Проверяем, виден ли элемент в области просмотра
        if (rect.top <= windowHeight && rect.bottom >= 0) {
          isAnyVisible = true;
          // Прогресс: 0 (элемент внизу viewport) -> 1 (элемент вверху viewport)
          const scrollProgress = Math.min(
            Math.max((windowHeight - rect.top) / windowHeight, 0),
            1,
          );
          const factor = parseFloat(item.dataset.factor) || 1;
          // Целевое смещение: от 120px * factor (внизу) до 0px (вверху)
          itemStates[index].targetY =
            Math.round(120 * (1 - scrollProgress) * factor * 100) / 100;
          // Обновляем последнее известное значение
          itemStates[index].lastKnownTargetY = itemStates[index].targetY;
        } else {
          // Если элемент не виден, оставляем targetY равным последнему известному значению
          itemStates[index].targetY = itemStates[index].lastKnownTargetY;
        }
      });

      // Запускаем анимацию, если есть видимые элементы и анимация ещё не активна
      if (isAnyVisible && !isAnimating) {
        isAnimating = true;
        requestAnimationFrame(animate);
      }
    }

    // Функция для плавного обновления позиций
    function animate() {
      let shouldContinue = false;

      itemStates.forEach((state) => {
        // Проверяем, нужно ли обновлять позицию
        if (Math.abs(state.currentY - state.targetY) > threshold) {
          shouldContinue = true;
          // Линейная интерполяция
          state.currentY += (state.targetY - state.currentY) * lerpFactor;
          // Округляем currentY
          state.currentY = Math.round(state.currentY * 100) / 100;
          // Обновляем transform
          state.element.style.transform = `translateY(${state.currentY}px)`;
        }
      });

      // Продолжаем анимацию, если есть изменения
      if (shouldContinue) {
        requestAnimationFrame(animate);
      } else {
        isAnimating = false;
      }
    }

    // Привязываем событие скролла
    window.addEventListener("scroll", updateParallax);

    // Вызываем при загрузке и инициализируем позиции
    updateParallax();
  }

  var scrollSpeedPer100ms = 200; /* 200px per 100ms */

  $(".anchor").on("click", function (event) {
    event.preventDefault();

    const $target = $($(this).attr("href"));
    const headerHeight =
      $(".header-v2__detachable-panel").length &&
      $(".header-v2__detachable-panel").css("position") === "fixed"
        ? $(".header-v2__detachable-panel").outerHeight()
        : 0;
    const scrollGap = parseInt($(".page").css("gap")) / 2;
    const scrollCoordinate = $target.offset().top - headerHeight;

    if ($target.length) {
      $("html, body").animate(
        {
          scrollTop: Math.ceil(scrollCoordinate - scrollGap),
        },
        600,
      );
    }
  });

  /* Карточки с историями */
  document.querySelectorAll("[data-case]").forEach((card) => {
    /* Получаем кнопку истории */
    const button = card.querySelector('.card__button');
    button.addEventListener('click', () => {
      /* Отправляем запрос */
      $.ajax({
        url: '/ajax/getCase.php',
        method: 'GET',
        data: {
          caseId: button.dataset.caseId
        },
        dataType: 'json',
        success: function(data) {
          $('#modal-case-body').html(data.preview);
        }
      });
    });
  });

  /* Кнопки отображения случаев*/
  document.querySelectorAll('.reviews-pin').forEach( (button, index) => {
		button.addEventListener('click', () => {
      let сards = document.querySelectorAll('[data-card]');
      let activePin = document.querySelector('.pin--current');

      сards.forEach( (card) => {
        if(card.dataset.card != button.dataset.choose) {
          card.style.display = "none";
        } else {
          card.style.display = "block";
        }

        if(button.dataset.choose == "all") {
          card.style.display = "block";
        }
      });
      if(button != activePin) {
        button.classList.add('pin--current');
        activePin.classList.remove('pin--current'); 
      }
		});
	});
});