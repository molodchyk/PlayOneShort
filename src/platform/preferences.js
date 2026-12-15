// Constrain persisted values to the defaults or an explicitly enumerated alternative.
export function preferences(defaults, choices = {}) {
  const normalize = (raw = {}) =>
    Object.fromEntries(
      Object.entries(defaults).map(([k, initial]) => {
        const v = raw[k],
          ok = choices[k] ? choices[k].includes(v) : typeof initial === 'boolean' && typeof v === 'boolean';
        return [k, ok ? v : initial];
      })
    );
  function watch(consume, onError = () => {}) {
    let active = true,
      ready = false;
    const cache = {};
    const updated = new Set();
    function changed(changes, area) {
      if (area !== 'local') return;
      let dirty = false;
      for (const name of Object.keys(defaults))
        if (Object.hasOwn(changes, name)) {
          updated.add(name);
          cache[name] = changes[name].newValue;
          dirty = true;
        }
      if (dirty && ready && active) consume(normalize(cache));
    }
    chrome.storage.onChanged.addListener(changed);
    chrome.storage.local
      .get(Object.keys(defaults))
      .then((values) => {
        for (const [name, value] of Object.entries(values)) if (!updated.has(name)) cache[name] = value;
        ready = true;
        if (active) consume(normalize(cache));
      })
      .catch(onError);
    return () => {
      active = false;
      chrome.storage.onChanged.removeListener(changed);
    };
  }
  async function set(name, value) {
    if (!Object.hasOwn(defaults, name)) throw Error('Unknown preference');
    await chrome.storage.local.set({ [name]: normalize({ [name]: value })[name] });
  }
  return { watch, set, reset: () => chrome.storage.local.set(defaults), normalize };
}
