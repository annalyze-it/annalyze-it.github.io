const gallery = document.querySelector('#slider-2');
const track = gallery.querySelector('.js-list-wrapper');
const thumbnails = [...gallery.querySelectorAll('[data-popup-id="slider-2-image"]')];
const originals = [...document.querySelector('#popups-images-stash').content.querySelectorAll('#slider-2-image img')];

function makeKeyboardAccessible(element, label, activate) {
  element.setAttribute('role', 'button');
  element.setAttribute('aria-label', label);
  element.tabIndex = 0;
  element.addEventListener('click', activate);
  element.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      activate();
    }
  });
}

for (const [direction, name, label] of [
  [-1, 'previous', 'Предыдущий слайд'],
  [1, 'next', 'Следующий слайд'],
]) {
  makeKeyboardAccessible(gallery.querySelector('.js-arrow_' + name), label, () => {
    const slideWidth = gallery.querySelector('.js-slide').getBoundingClientRect().width;
    track.scrollBy({ left: direction * slideWidth, behavior: 'smooth' });
  });
}

const dialog = document.createElement('dialog');
dialog.className = 'gallery-dialog';
dialog.setAttribute('aria-label', 'Просмотр документа');
dialog.innerHTML = '<button type="button" class="gallery-close" aria-label="Закрыть">×</button><button type="button" class="gallery-previous" aria-label="Предыдущий документ">‹</button><img alt=""><button type="button" class="gallery-next" aria-label="Следующий документ">›</button>';
document.body.append(dialog);

let current = 0;
function showImage(index) {
  current = (index + originals.length) % originals.length;
  const image = dialog.querySelector('img');
  image.src = originals[current].getAttribute('src');
  image.alt = 'Документ ' + (current + 1) + ' из ' + originals.length;
}

thumbnails.forEach((thumbnail, index) => {
  makeKeyboardAccessible(thumbnail, 'Увеличить документ ' + (index + 1), () => {
    showImage(index);
    dialog.showModal();
  });
});

dialog.querySelector('.gallery-close').addEventListener('click', () => dialog.close());
dialog.querySelector('.gallery-previous').addEventListener('click', () => showImage(current - 1));
dialog.querySelector('.gallery-next').addEventListener('click', () => showImage(current + 1));
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowLeft') showImage(current - 1);
  if (event.key === 'ArrowRight') showImage(current + 1);
});

makeKeyboardAccessible(document.querySelector('[data-step-scroll]'), 'Перейти к следующему разделу', () => {
  document.querySelector('#advantages-blocks').scrollIntoView({ behavior: 'smooth' });
});
