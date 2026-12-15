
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
