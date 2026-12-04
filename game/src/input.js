export function bindControls({ start, submit }) {
  document.querySelector('#begin').addEventListener('click', start);
  document.querySelector('#again').addEventListener('click', start);
  const field = document.querySelector('#guess');
  document.querySelector('#word-form').addEventListener('submit', event => {
    event.preventDefault();
    submit(field.value);
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Enter' || event.repeat || event.isComposing || event.target !== document.body) return;
    const action = document.querySelector('#begin:not([hidden]), #again:not([hidden])');
    if (action && !action.closest('[hidden]')) action.click();
  });
}
