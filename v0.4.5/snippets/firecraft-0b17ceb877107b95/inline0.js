
export function fc_write_clipboard_png(bytes) {
  try {
    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') return false;
    const blob = new Blob([bytes], { type: 'image/png' });
    navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]).catch(() => {});
    return true;
  } catch (_) {
    return false;
  }
}

export function fc_read_browser_clipboard(on_payload) {
  try {
    if (!navigator.clipboard) return false;
    const finish = (payload) => {
      try { on_payload(payload); } catch (_) {}
    };
    const fallbackText = () => {
      if (typeof navigator.clipboard.readText === 'function') {
        navigator.clipboard.readText()
          .then((txt) => finish(txt && txt.length > 0 ? txt : 'FIRECRAFT_CLIPBOARD'))
          .catch(() => finish('FIRECRAFT_CLIPBOARD'));
      } else {
        finish('FIRECRAFT_CLIPBOARD');
      }
    };
    if (typeof navigator.clipboard.read === 'function') {
      navigator.clipboard.read().then(async (items) => {
        for (const item of items) {
          const imgType = item.types.find((t) => t.startsWith('image/') && t !== 'image/svg+xml');
          if (imgType) {
            const blob = await item.getType(imgType);
            const buf = new Uint8Array(await blob.arrayBuffer());
            let bin = '';
            const chunk = 0x8000;
            for (let i = 0; i < buf.length; i += chunk) {
              bin += String.fromCharCode.apply(null, buf.subarray(i, i + chunk));
            }
            finish('FIRECRAFT_IMAGE:' + btoa(bin));
            return;
          }
          if (item.types.includes('image/svg+xml')) {
            const blob = await item.getType('image/svg+xml');
            finish(await blob.text());
            return;
          }
          if (item.types.includes('text/plain')) {
            const blob = await item.getType('text/plain');
            const txt = await blob.text();
            finish(txt && txt.length > 0 ? txt : 'FIRECRAFT_CLIPBOARD');
            return;
          }
        }
        finish('FIRECRAFT_CLIPBOARD');
      }).catch(() => fallbackText());
      return true;
    }
    if (typeof navigator.clipboard.readText === 'function') {
      fallbackText();
      return true;
    }
    return false;
  } catch (_) {
    return false;
  }
}
