const picker = document.querySelector('.ih-picker');
if (picker) {
    const choices = picker.querySelectorAll('.ih-choice');
    const images = picker.querySelectorAll('.ih-visual img');
    choices.forEach((choice, index) => {
        choice.addEventListener('click', () => {
            choices.forEach((button, i) => {
                const selected = i === index;
                const offer = document.getElementById(button.getAttribute('aria-controls'));
                button.setAttribute('aria-pressed', String(selected));
                offer.hidden = images[i].hidden = !selected;
                if (!selected) offer.querySelector('details').open = false;
            });
        });
    });
}
