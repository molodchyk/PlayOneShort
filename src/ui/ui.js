export const byId = (id) => document.getElementById(id);
export function node(tag, name, text) {
  const n = document.createElement(tag);
  if (name) n.className = name;
  if (text !== undefined) n.textContent = text;
  return n;
}
export function status(text = '', error = false) {
  const output = byId('status');
  output.classList.toggle('error', error);
  output.textContent = text;
}
