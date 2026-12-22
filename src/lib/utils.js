export function downloadFile(url, fileName) {
  if (!url) return false;

  let targetUrl = url;
  if (url.includes('supabase.co/storage/v1/object/public/') && !url.includes('download=')) {
    const separator = url.includes('?') ? '&' : '?';
    targetUrl = `${url}${separator}download=${encodeURIComponent(fileName || '')}`;
  }

  const link = document.createElement('a');
  link.href = targetUrl;
  link.download = fileName || 'download';
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  return true;
}

export function scrollToSection(sectionId) {
  const el = document.getElementById(sectionId);
  if (!el) return;
  el.scrollIntoView({ behavior: 'smooth', block: 'start' });
}
