(function () {
  var mobile = /Android|iPhone|iPad|iPod|MicroMessenger/i.test(navigator.userAgent) ||
    (window.matchMedia && window.matchMedia('(pointer: coarse)').matches);
  if (!mobile || /(?:^|[?&])3d=1(?:&|$)/.test(location.search)) return;
  var switched = false;
  function fallback(use3D) {
    if (switched) return;
    switched = true;
    location.replace(new URL(use3D ? './mobile-3d/' : './mobile.html', location.href).href);
  }
  try {
    var probe = document.createElement('canvas');
    var gl = probe.getContext('webgl2', { antialias: false, depth: true, alpha: false });
    if (!gl) { fallback(); return; }
    var ext = gl.getExtension('WEBGL_lose_context');
    if (ext) ext.loseContext();
  } catch (_) { fallback(); return; }
  document.addEventListener('webglcontextlost', function (event) {
    if (event.target && event.target.isConnected && event.target.closest('#root')) fallback(true);
  }, true);
  window.addEventListener('error', function (event) {
    if (event.target && event.target.tagName === 'SCRIPT' &&
        event.target.getAttribute('type') === 'module') fallback(true);
  }, true);
  function checkError() {
    var status = document.querySelector('#root .scene-status');
    if (status && /无法启动|Could not start/i.test(status.textContent || '')) fallback(true);
  }
  document.addEventListener('DOMContentLoaded', function () {
    var root = document.getElementById('root');
    // A non-functioning GPU or a rejected scene module should not trap phone visitors.
    if (root && window.MutationObserver) {
      new MutationObserver(checkError).observe(root, {
        childList: true, subtree: true, characterData: true
      });
    }
    checkError();
    window.setTimeout(function () {
      if (document.visibilityState !== 'hidden' &&
          !document.querySelector('#root canvas')) {
        var link = document.getElementById('mobile-version');
        if (link) link.className += ' still-loading';
      }
    }, 12000);
  }, { once: true });
}());
