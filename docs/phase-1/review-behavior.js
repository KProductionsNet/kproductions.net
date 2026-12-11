// Review interactions only. The production slideshow is a later phase.
for (const button of document.querySelectorAll('[data-scene]')) {
  button.addEventListener('click', () => selectScene(button.dataset.scene));
}
function selectScene(scene) {
  for (const panel of document.querySelectorAll('[data-scene-panel]')) panel.hidden = panel.dataset.scenePanel !== scene;
  for (const button of document.querySelectorAll('[data-scene]')) button.setAttribute('aria-pressed', String(button.dataset.scene === scene));
}
selectScene('0');
for (const link of document.querySelectorAll('a[href="#inquiry-preview"]')) {
  link.addEventListener('click', () => {
    const preview = document.getElementById('inquiry-preview');
    if (preview) preview.open = true;
  });
}
