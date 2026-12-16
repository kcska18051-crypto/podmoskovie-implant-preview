/* Всплывающие окна страницы «Имплантация» (варианты лечения, хирургические шаблоны). */
(function () {
    var lastOpener = null;

    function closeDialog(dialog) {
        if (dialog.open && typeof dialog.close === 'function') {
            dialog.close();
        }
    }

    document.addEventListener('click', function (event) {
        var opener = event.target.closest('[data-implant-dialog]');
        if (opener) {
            var dialog = document.getElementById(opener.getAttribute('data-implant-dialog'));
            if (dialog && typeof dialog.showModal === 'function') {
                event.preventDefault();
                lastOpener = opener;
                dialog.showModal();
            }
            return;
        }

        var closer = event.target.closest('[data-implant-dialog-close]');
        if (closer) {
            var parentDialog = closer.closest('dialog');
            if (parentDialog) {
                closeDialog(parentDialog);
            }
            return;
        }

        // Клик по затемнённому фону закрывает окно.
        if (event.target.tagName === 'DIALOG' && event.target.classList.contains('implant-dialog')) {
            var rect = event.target.getBoundingClientRect();
            if (event.clientX < rect.left || event.clientX > rect.right ||
                event.clientY < rect.top || event.clientY > rect.bottom) {
                closeDialog(event.target);
            }
        }
    });

    /* Карусель «Преимущества и технологии» (.swiper--js-init-equipment, init в anton-update.js):
       autoHeight: true, а с 768px — false. Класс swiper-autoheight Swiper ставит только при инициализации.
       Если страница открыта на десктопе и окно сузили, Swiper включает autoHeight, но класса нет:
       слайды тянутся на 100% высоты обёртки, а autoHeight подгоняет обёртку под слайд — высота растёт
       с каждым пересчётом (пустая бирюзовая область). Держим параметр и класс в соответствии с шириной. */
    var equipmentQuery = window.matchMedia('(max-width: 767.98px)');

    function syncEquipmentAutoHeight() {
        var el = document.querySelector('.implant-benefits .swiper--js-init-equipment');
        var swiper = el && el.swiper;
        if (!swiper || swiper.destroyed) {
            return;
        }
        var mobile = equipmentQuery.matches;
        var changed = swiper.params.autoHeight !== mobile ||
            swiper.el.classList.contains('swiper-autoheight') !== mobile;
        if (changed) {
            swiper.params.autoHeight = mobile;
            swiper.el.classList.toggle('swiper-autoheight', mobile);
            if (!mobile) {
                swiper.wrapperEl.style.height = '';
            }
            swiper.update();
        }
        if (mobile) {
            swiper.updateAutoHeight(0);
        }
    }

    // Swiper сам переключает параметры брейкпоинта на resize — синхронизируемся уже после него.
    function syncEquipmentAutoHeightLater() {
        setTimeout(syncEquipmentAutoHeight, 50);
    }

    if (typeof equipmentQuery.addEventListener === 'function') {
        equipmentQuery.addEventListener('change', syncEquipmentAutoHeightLater);
    } else if (typeof equipmentQuery.addListener === 'function') {
        equipmentQuery.addListener(syncEquipmentAutoHeightLater);
    }

    window.addEventListener('load', function () {
        var el = document.querySelector('.implant-benefits .swiper--js-init-equipment');
        if (el && el.swiper && typeof el.swiper.on === 'function') {
            el.swiper.on('breakpoint', syncEquipmentAutoHeightLater);
            el.swiper.on('resize', syncEquipmentAutoHeightLater);
        }
        syncEquipmentAutoHeight();
    });

    document.querySelectorAll('.implant-dialog').forEach(function (dialog) {
        dialog.addEventListener('close', function () {
            if (lastOpener) {
                lastOpener.focus({preventScroll: true});
                lastOpener = null;
            }
        });
    });

    /* «Имплантация — золотой стандарт»: фото врача обрезается по белому «желе».
       Скрипт сайта рисует «желе» в canvas секции; каждый кадр берём оттуда форму как маску
       и рисуем через неё фото в отдельный canvas поверх <img>. Файл фото не меняется,
       край повторяет анимацию (в т.ч. прогиб от курсора). Пока «желе» не нарисовано
       (скрипт сайта запускает его после первого скролла/движения мыши), видно обычное фото. */
    (function jellyPhotoMask() {
        var section = document.querySelector('.jelly-wrapper');
        var jelly = section && section.querySelector(':scope > canvas');
        var img = section && section.querySelector('.hidden-sm-down picture img');
        if (!jelly || !img) {
            return;
        }
        var picture = img.parentElement;
        var mask = document.createElement('canvas');
        mask.className = 'jelly-photo-mask';
        mask.setAttribute('aria-hidden', 'true');
        picture.appendChild(mask);
        var ctx = mask.getContext('2d');
        var jellyCtx = null;
        var ready = false;
        var visible = false;
        var running = false;

        function jellyDrawn() {
            try {
                jellyCtx = jellyCtx || jelly.getContext('2d');
                var d = jellyCtx.getImageData(Math.floor(jelly.width / 2), Math.floor(jelly.height / 2), 1, 1).data;
                return d[3] > 0;
            } catch (e) {
                return false;
            }
        }

        function setMasked(on) {
            section.classList.toggle('jelly-photo-masked', on);
        }

        function frame() {
            if (!visible) {
                running = false;
                return;
            }
            var ir = img.getBoundingClientRect();
            var cr = jelly.getBoundingClientRect();
            var usable = ir.width > 0 && cr.width > 0 && img.complete && img.naturalWidth > 0 &&
                getComputedStyle(jelly).display !== 'none';
            if (usable && !ready) {
                ready = jellyDrawn();
            }
            if (!usable || !ready) {
                setMasked(false);
                window.requestAnimationFrame(frame);
                return;
            }
            // Маска ровно поверх <img> (picture бывает шире самого фото)
            var pr = picture.getBoundingClientRect();
            mask.style.left = (ir.left - pr.left) + 'px';
            mask.style.top = (ir.top - pr.top) + 'px';
            mask.style.width = ir.width + 'px';
            mask.style.height = ir.height + 'px';
            var dpr = window.devicePixelRatio || 1;
            var w = Math.round(ir.width * dpr);
            var h = Math.round(ir.height * dpr);
            if (mask.width !== w || mask.height !== h) {
                mask.width = w;
                mask.height = h;
            }
            var kx = jelly.width / cr.width;
            var ky = jelly.height / cr.height;
            ctx.globalCompositeOperation = 'source-over';
            ctx.clearRect(0, 0, w, h);
            // Форма «желе» под фото → альфа-маска
            ctx.drawImage(jelly, (ir.left - cr.left) * kx, (ir.top - cr.top) * ky, ir.width * kx, ir.height * ky, 0, 0, w, h);
            // Фото только там, где «желе»
            ctx.globalCompositeOperation = 'source-in';
            ctx.drawImage(img, 0, 0, w, h);
            setMasked(true);
            window.requestAnimationFrame(frame);
        }

        function start() {
            if (!running) {
                running = true;
                window.requestAnimationFrame(frame);
            }
        }

        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (entries) {
                visible = entries[0].isIntersecting;
                if (visible) {
                    start();
                }
            }).observe(section);
        } else {
            visible = true;
            start();
        }
    })();
})();
