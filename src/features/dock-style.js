export const style = `
:host{all:initial;position:fixed;z-index:1990;display:block;direction:ltr}
:host([hidden]),[hidden]{display:none!important}
*{box-sizing:border-box}
section,button,select{font:600 13px/1.35 system-ui,"Segoe UI",sans-serif;font-variant-numeric:tabular-nums;color:#fff}
section{width:min(230px,calc(100vw - 24px));padding:14px;background:#1f2128;border:1px solid #ffffff25;border-radius:20px;box-shadow:0 6px 26px #0f122427}
header,.row,.track{display:flex;align-items:center;justify-content:space-between;gap:6px}
header{margin-bottom:10px;font-size:12px;letter-spacing:.01em;color:#ffb4a1}
button,select{display:inline-flex;align-items:center;justify-content:center;min-height:32px;padding:5px 9px;border-radius:10px;cursor:pointer;background:#35373f;border:1px solid transparent;text-align:center}
button:hover,select:hover{border-color:#ffb4a1;background:#42444e}
button:focus-visible,select:focus-visible,input:focus-visible{outline:2px solid #ffb199;outline-offset:3px}
#toggle,#expand{color:#441414;background:#ffb49f;flex:1}
#toggle:hover,#expand:hover{background:#ffcfbf}
#expand{min-height:36px;border-radius:14px;padding:6px 12px;box-shadow:0 4px 16px #0c0f1f29}
#fold{font-size:19px;padding:0 7px;background:transparent;line-height:1;min-height:26px}
#speed{color:#fff;font-size:13px;font-weight:600;min-height:28px;padding:3px}
#time{color:#e4e6ed;font-size:12px}
#seek{display:block;width:100%;margin:7px 0 11px;padding:0;cursor:pointer;accent-color:#ffad97}
#notice{font-size:12px;color:#ffb4a1;margin:7px 0 0}
#notice:empty{display:none}
button:disabled,input:disabled{opacity:.6;cursor:default}
@media (forced-colors:active){section,button,select{border:1px solid ButtonText}}
`;
