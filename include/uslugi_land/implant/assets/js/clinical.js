document.querySelectorAll('.clinical-compare').forEach(compare => {
    const control = compare.querySelector('input');
    function update() {
        const value = control.valueAsNumber;
        compare.style.setProperty('--before', value + '%');
        control.setAttribute('aria-valuetext', 'До лечения ' + value + '%, после лечения ' + (100 - value) + '%');
        compare.querySelectorAll('button').forEach(button => {
            button.setAttribute('aria-pressed', String(control.value === button.dataset.before));
        });
    }
    control.addEventListener('input', update);
    compare.querySelectorAll('button').forEach(button => {
        button.addEventListener('click', () => {
            control.value = control.value === button.dataset.before ? '50' : button.dataset.before;
            update();
        });
    });
    compare.querySelectorAll('img').forEach(image => {
        function unavailable() {
            compare.hidden = true;
            if (!document.querySelector('.clinical-compare:not([hidden])')) {
                document.querySelector('.clinical-hint').hidden = true;
            }
        }
        image.addEventListener('error', unavailable);
        if (image.complete && !image.naturalWidth) unavailable();
    });
    update();
});
