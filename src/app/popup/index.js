import '../../ui/base.css';
import { localize, t } from '../../platform/i18n.js';
import { byId } from '../../ui/ui.js';
import { bindPreferences } from '../../ui/bind.js';
import { settings } from '../../features/settings.js';

localize();
document.title = t('appName');
bindPreferences(settings, (state) => {
  for (const el of byId('controls').querySelectorAll('input')) el.disabled = !state.enabled;
  byId('shortcuts').hidden = !(state.enabled && state.keys);
});
