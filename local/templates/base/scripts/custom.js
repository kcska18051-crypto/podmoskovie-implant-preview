  $(".open-form-doctors").on("click", function () {
  $(".doctors-page-modal").show();
});

$(document).mouseup(function (e) {
  var modal = $(".doctors-page-modal");
  if (!modal.is(e.target) && modal.has(e.target).length === 0) {
    modal.hide();
  }
});

document.addEventListener("DOMContentLoaded", () => {
  /* Для кнопки */
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (
        mutation.type === "childList" &&
        mutation.target.querySelector(".comagic-c-buttons")
      ) {
        let tgBtn = mutation.target.querySelector(".comagic-c-buttons");
        tgBtn.classList.add("comagic-c-buttons__mobile-position");
        observer.disconnect();
      }
    });
  });

  observer.observe(document.body, { subtree: true, childList: true });
});

document.addEventListener("DOMContentLoaded", () => {
  let isDesktop; /* т.е. не смартфон, а любой десктоп */

  function initGlobalConstant() {
    isDesktop = window.matchMedia("(min-width: 740px)").matches;
  }

  initGlobalConstant();

  if (!isDesktop) {
    document.querySelectorAll(".js-init--mobile-slider").forEach((element) => {
      const swiper = new Swiper(element, {
        slidesPerGroup: 1,
        slidesPerView: 1,
        autoHeight: true,
        allowTouchMode: true,
        preventClicks: false,
        preventClicksPropagation: false,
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
          540: {
            slidesPerGroup: 2,
            slidesPerView: 2,
          },
        },
      });
    });
  }

  function initPmNavigation() {
    const panel = document.querySelector('#pm-navigation');
    if (!panel || panel.dataset.pmInitialized === 'true') return;

    const title = panel.querySelector('#pm-panel-title');
    const back = panel.querySelector('[data-pm-back]');
    const menu = panel.querySelector('[data-pm-menu-view]');
    const close = panel.querySelector('[data-pm-close]');
    const scrollArea = panel.querySelector('.pm-panel-body');
    const sections = [
      ...panel.querySelectorAll('[data-pm-view][data-menu-section]')
    ];

    if (!menu || !close || typeof panel.showModal !== 'function') {
      console.warn('Не хватает элементов диалога #pm-navigation');
      return;
    }

    panel.dataset.pmInitialized = 'true';

    let currentView = 'menu';
    let openedFromMenu = false;
    let returnFocus = null;
    let sectionTrigger = null;

    const mobile = matchMedia('(max-width: 760px)');
    let categoryId = 0;

    panel.querySelectorAll('details').forEach(group => {
      const summary = group.querySelector(':scope > summary');
      const direction = [...group.querySelectorAll('.pm-direction')]
        .find(item => item.closest('details') === group);
      const links = [...group.querySelectorAll('.pm-service-links')]
        .find(item => item.closest('details') === group);
      const destination = direction?.getAttribute('href')?.trim();
      if (!summary || !links || !destination) return;

      const hasChildren = [...links.querySelectorAll('a[href]')]
        .some(item => !item.matches('.pm-direction') && item.closest('details') === group);
      group.classList.toggle('pm-service-leaf', !hasChildren);

      let link = summary.querySelector('.pm-mobile-category-link');
      if (!link) {
        link = document.createElement('a');
        link.className = 'pm-mobile-category-link';
        // Copy the label without creating nested interactive elements or duplicate IDs.
        const label = summary.cloneNode(true);
        label.querySelectorAll('a, button, input, select, textarea').forEach(item => {
          item.replaceWith(document.createTextNode(item.textContent));
        });
        label.querySelectorAll('[id]').forEach(item => item.removeAttribute('id'));
        link.append(...label.childNodes);
        summary.append(link);
      }

      // Keep the PHP-provided URL, including relative paths, unchanged.
      link.setAttribute('href', destination);
      if (hasChildren) {
        if (!links.id) {
          let id;
          do {
            id = `pm-category-links-${++categoryId}`;
          } while (document.getElementById(id));
          links.id = id;
        }
        link.setAttribute('aria-controls', links.id);
      } else {
        link.removeAttribute('aria-controls');
      }

      const syncLink = () => {
        if (hasChildren) link.setAttribute('aria-expanded', String(group.open));
        else link.removeAttribute('aria-expanded');
      };

      link.addEventListener('click', event => {
        if (!mobile.matches || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        if (hasChildren && !group.open) {
          event.preventDefault();
          group.open = true;
          syncLink();
        }
        // Expanded categories and leaves follow their regular PHP links.
        event.stopPropagation();
      });
      group.addEventListener('toggle', syncLink);
      syncLink();
    });

    function markCurrentLinks() {
      const normalizePath = path => path.replace(/\/+$/, '') || '/';
      const currentPath = normalizePath(location.pathname);

      panel.querySelectorAll('a[href]').forEach(link => {
        if (link.getAttribute('aria-current') === 'page') {
          link.removeAttribute('aria-current');
        }

        const href = link.getAttribute('href')?.trim();
        if (!href || href.startsWith('#') || link.hasAttribute('data-pm-open')) {
          return;
        }

        try {
          const url = new URL(href, document.baseURI);
          if (
            url.origin === location.origin
            && normalizePath(url.pathname) === currentPath
          ) {
            link.setAttribute('aria-current', 'page');
          }
        } catch {
          // An invalid link must not interrupt menu initialization.
        }
      });
    }

    function syncButtons() {
      document.querySelectorAll('[data-pm-open]').forEach(button => {
        button.setAttribute('aria-controls', panel.id);
        button.setAttribute(
          'aria-expanded',
          String(panel.open && button.dataset.pmOpen === currentView)
        );
      });
    }

    function showView(name, trigger = null) {
      const isMenu = name === 'menu';
      const section = isMenu
        ? null
        : sections.find(item => item.dataset.menuSection === name);

      if (!isMenu && !section) {
        console.warn('Не найдена секция меню:', name);
        return false;
      }

      menu.hidden = !isMenu;
      sections.forEach(item => {
        item.hidden = item !== section;
      });

      if (section?.matches('details')) {
        section.open = true;
      }

      if (title) {
        title.textContent = isMenu
          ? 'Меню'
          : section.dataset.pmTitle || trigger?.textContent.trim() || name;
      }

      if (back) back.hidden = isMenu || !openedFromMenu;

      const sectionPath = section?.dataset.menuSection
        ?.trim()
        .replace(/^\/+|\/+$/g, '');

      panel.querySelectorAll('.pm-link-section').forEach(link => {
        link.href = sectionPath ? `/${sectionPath}/` : '/';
      });

      panel.querySelectorAll('.pm-all-services').forEach(link => {
        link.hidden = name !== 'services';
      });

      currentView = name;
      if (scrollArea) scrollArea.scrollTop = 0;
      markCurrentLinks();
      syncButtons();
      return true;
    }

    document.addEventListener('click', event => {
      if (!(event.target instanceof Element)) return;

      const trigger = event.target.closest('[data-pm-open]');
      if (!trigger) return;
      if (
        trigger.matches('a[href]')
        && (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      ) return;

      const name = trigger.dataset.pmOpen;
      if (
        name !== 'menu'
        && !sections.some(section => section.dataset.menuSection === name)
      ) {
        console.warn('Не найдена секция меню:', name);
        return;
      }

      event.preventDefault();

      if (!panel.open) {
        returnFocus = trigger;
        openedFromMenu = false;
        sectionTrigger = null;
      } else if (currentView === 'menu' && name !== 'menu') {
        openedFromMenu = true;
        sectionTrigger = trigger;
      }

      if (name === 'menu') openedFromMenu = false;
      showView(name, trigger);
      if (!panel.open) panel.showModal();
      document.body.classList.add('pm-navigation-open');
      syncButtons();
      close.focus();
    });

    close.addEventListener('click', event => {
      event.preventDefault();
      panel.close();
    });

    back?.addEventListener('click', event => {
      event.preventDefault();
      openedFromMenu = false;
      showView('menu');
      const target = sectionTrigger?.isConnected
        ? sectionTrigger
        : menu.querySelector('button, a[href], [tabindex="0"]');
      (target || close).focus();
    });

    panel.addEventListener('click', event => {
      if (event.target !== panel) return;
      const rect = panel.getBoundingClientRect();
      const outside = event.clientX < rect.left
        || event.clientX > rect.right
        || event.clientY < rect.top
        || event.clientY > rect.bottom;
      if (outside) panel.close();
    });

    // Also handles the native dialog Escape action.
    panel.addEventListener('close', () => {

      openedFromMenu = false;
      sectionTrigger = null;
      syncButtons();
      const target = returnFocus;
      returnFocus = null;
      document.body.classList.remove('pm-navigation-open');
      if (target?.isConnected) target.focus({ preventScroll: true });
    });

    document.addEventListener('click', event => {
      if (!(event.target instanceof Element)) return;
      const button = event.target.closest('[data-pm-book]');
      if (!button) return;

      const form = document.querySelector('#appointment');
      if (!form) return;
      event.preventDefault();

      const focusForm = () => {
        form.scrollIntoView({ behavior: 'instant', block: 'start' });
        form.querySelector('input:not([type="hidden"]), textarea, button')
          ?.focus({ preventScroll: true });
      };

      if (panel.open) {
        returnFocus = null;
        panel.addEventListener('close', focusForm, { once: true });
        panel.close();
      } else {
        focusForm();
      }
    });

    showView('menu');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPmNavigation, { once: true });
  } else {
    initPmNavigation();
  }

  const nav = document.querySelector('.pm-nav');
  if (nav) {
    const placeholder = document.createElement('div');
    placeholder.className = 'pm-nav-placeholder';
    nav.before(placeholder);
    placeholder.append(nav);
    new ResizeObserver(() => {
      document.documentElement.style.setProperty('--pm-nav-height', `${nav.getBoundingClientRect().height}px`);
    }).observe(nav);
  }
  const quick = document.querySelector('.pm-mobile-quick');
  if (quick) {
    const placeholder = document.createElement('div');
    placeholder.className = 'pm-quick-placeholder';
    quick.before(placeholder);
    placeholder.append(quick);
  }

  const strip = document.querySelector('.booking-strip');
  const hero = document.querySelector('.hero');
  const desktop = matchMedia('(min-width: 761px)');
  let queued = false;
  const update = () => {
    queued = false;
    const pastHero = hero ? hero.getBoundingClientRect().bottom <= 0 : window.scrollY >= 200;
    const fixedNav = !strip && pastHero;
    document.documentElement.classList.toggle('pm-header-past-hero', fixedNav);
    document.documentElement.classList.toggle('pm-nav-fixed', desktop.matches && fixedNav);
    const visible = Boolean(strip && pastHero && !(formBounds.top < window.innerHeight && formBounds.bottom > 0));
    if (strip) {
      strip.classList.toggle('is-visible', visible);
      strip.inert = !visible;
      strip.setAttribute('aria-hidden', String(!visible));
    }
    document.documentElement.classList.toggle('booking-strip-active', visible);
    const headerHeight = fixedNav
      ? (desktop.matches ? nav?.getBoundingClientRect().height || 0 : quick?.getBoundingClientRect().height || 0)
      : 0;
    document.documentElement.style.setProperty('--pm-mobile-nav-height', `${quick?.getBoundingClientRect().height || 0}px`);
    document.documentElement.style.setProperty('--pm-fixed-top-height', `${headerHeight + (visible ? strip.getBoundingClientRect().height : 0)}px`);
  };
  const schedule = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('pageshow', schedule);
  new ResizeObserver(schedule).observe(document.body);
  const barObserver = new ResizeObserver(schedule);
  [strip, nav, quick].filter(Boolean).forEach(bar => barObserver.observe(bar));
  strip?.querySelector('.booking-strip__button')?.addEventListener('click', event => {
    event.preventDefault();
  });
  const panel = document.querySelector('#pm-navigation');
  panel?.addEventListener('click', event => {
    const link = event.target.closest('a[href]');
    if (desktop.matches && link && !event.defaultPrevented && !link.hasAttribute('data-pm-open')) panel.close();
  });
  update();

  /* Добавление всплывающего окна */

  document.querySelectorAll('[data-event="hover-anchor"]').forEach((el) => {
    let pinned = false;
    let message = el.querySelector('.pm-slabovid-msg');
    el.addEventListener('mouseenter', () => {
      pinned = true;
      message.classList.add('is-open');
    });

    el.addEventListener('mouseleave', () => {
      pinned = false;
      message.classList.remove('is-open');
    })
  });

  // function callStaticPhone(event) {
  //   event.preventDefault();
  //   event.stopImmediatePropagation();

  //   window.location.href = 'tel:+74852744545';
  // }

  // document.querySelectorAll('a[data-event="need-phone-old"]').forEach((el) => {
  //   el.removeAttribute('href');
  //   el.addEventListener('click', callStaticPhone);

  //   el.addEventListener('keydown', (event) => {
  //     if (event.key === 'Enter') {
  //       callStaticPhone(event);
  //     }
  //   });
  // });
});
