(() => {
    const viewport = document.querySelector('.implant-team .doctors-slider__wrapper');
    const controls = document.querySelector('.team-controls');
    if (!viewport || !controls) return;

    function connect() {
        const slider = viewport.swiper;
        if (!slider || controls.dataset.ready) return;
        controls.dataset.ready = 'true';
        const [prev, next] = controls.querySelectorAll('button');
        const status = controls.querySelector('span');
        function update() {
            const count = slider.slides.length;
            const current = Math.min(slider.activeIndex + 1, count);
            status.textContent = current + ' из ' + count;
            prev.disabled = slider.isBeginning;
            next.disabled = current === count || slider.isEnd;
            controls.hidden = count < 2;
        }
        prev.addEventListener('click', () => slider.slideTo(slider.activeIndex - 1));
        next.addEventListener('click', () => slider.slideTo(slider.activeIndex + 1));
        slider.on('slideChange transitionEnd resize update', update);
        update();
    }
    document.addEventListener('DOMContentLoaded', connect);
    window.addEventListener('load', connect);
})();
