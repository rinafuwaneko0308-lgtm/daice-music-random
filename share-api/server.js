const http = require('node:http');
const { URL } = require('node:url');

const PORT = process.env.PORT || 10000;
const SITE_URL = 'https://daice-music-random.onrender.com/';

function escapeHtml(value) {
  return String(value || '').replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function safeHttpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === 'https:' ? url.href : '';
  } catch {
    return '';
  }
}

http.createServer((req, res) => {
  const requestUrl = new URL(req.url, 'http://localhost');
  const title = requestUrl.searchParams.get('title') || 'Da-iCE MUSIC RANDOM';
  const artist = requestUrl.searchParams.get('artist') || 'Da-iCE';
  const image = safeHttpsUrl(requestUrl.searchParams.get('image'));
  const description = '音楽ガチャで出会った一曲。次は、君の一曲。';
  const pageTitle = title + ' | Da-iCE MUSIC RANDOM';
  const imageTags = image
    ? '<meta name="twitter:image" content="' + escapeHtml(image) + '">' +
      '<meta name="twitter:image:alt" content="' + escapeHtml(title + ' / ' + artist) + '">' +
      '<meta property="og:image" content="' + escapeHtml(image) + '">' +
      '<meta property="og:image:alt" content="' + escapeHtml(title + ' / ' + artist) + '">'
    : '';
  const html = '<!doctype html><html lang="ja"><head><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>' + escapeHtml(pageTitle) + '</title>' +
    '<meta name="description" content="' + escapeHtml(description) + '">' +
    '<meta name="twitter:card" content="summary">' +
    '<meta name="twitter:title" content="' + escapeHtml(title) + '">' +
    '<meta name="twitter:description" content="' + escapeHtml(artist + ' · ' + description) + '">' +
    imageTags +
    '<meta property="og:type" content="website">' +
    '<meta property="og:title" content="' + escapeHtml(title) + '">' +
    '<meta property="og:description" content="' + escapeHtml(artist + ' · ' + description) + '">' +
    '<meta property="og:url" content="' + escapeHtml(requestUrl.href) + '">' +
    '<meta http-equiv="refresh" content="1;url=' + SITE_URL + '">' +
    '<style>body{margin:0;background:#08090b;color:#f7f8fa;font-family:-apple-system,BlinkMacSystemFont,sans-serif;display:grid;min-height:100vh;place-items:center;text-align:center}a{color:#fff}main{padding:24px}</style>' +
    '</head><body><main><p>' + escapeHtml(title) + '</p><p><a href="' + SITE_URL + '">Da-iCE MUSIC RANDOM を開く</a></p></main>' +
    '<script>setTimeout(()=>location.replace(' + JSON.stringify(SITE_URL) + '),700)</script></body></html>';
  res.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'public, max-age=300',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(html);
}).listen(PORT, '0.0.0.0', () => {
  console.log('Da-iCE share-card server listening on ' + PORT);
});
