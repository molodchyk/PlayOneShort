import { t } from '../platform/i18n.js';
import { byId, status } from './ui.js';

export function bindPreferences(store, updated = () => {}) {
  const controls = [...document.querySelectorAll('[data-pref]')];
  let previous;
  function show(current) {
    previous = current;
    for (const input of controls) {
      const value = current[input.dataset.pref];
      if (input.type === 'checkbox') input.checked = value;
      else input.value = String(value);
      input.disabled = false;
    }
    updated(current);
  }
  async function save(change) {
    try {
      await change();
      status(t('saved'));
    } catch {
      if (previous) show(previous);
      status(t('storageError'), true);
    }
  }
  for (const input of controls) {
    input.disabled = true;
    input.addEventListener('change', () =>
      save(() => store.set(input.dataset.pref, input.type === 'checkbox' ? input.checked : input.value))
    );
  }
  byId('reset')?.addEventListener('click', () => save(() => store.reset()));
  return store.watch(show, () => status(t('storageError'), true));
}
