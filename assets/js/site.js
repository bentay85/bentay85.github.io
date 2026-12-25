document.addEventListener('DOMContentLoaded', function () {
  // Copy button on every code block in the page content.
  document.querySelectorAll('main pre').forEach(function (pre) {
    var holder = document.createElement('div');
    holder.className = 'code-holder';
    pre.parentNode.insertBefore(holder, pre);
    holder.appendChild(pre);

    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'copy-btn';
    btn.textContent = 'Copy';
    btn.setAttribute('aria-label', 'Copy the code in this block');
    holder.appendChild(btn);

    btn.addEventListener('click', function () {
      var text = pre.innerText;
      var reset = function (label) {
        btn.textContent = label;
        btn.classList.toggle('copied', label === 'Copied');
        window.setTimeout(function () {
          btn.textContent = 'Copy';
          btn.classList.remove('copied');
        }, 2000);
      };
      var legacyCopy = function () {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        var ok = false;
        try { ok = document.execCommand('copy'); } catch (e) { /* fall through */ }
        document.body.removeChild(ta);
        reset(ok ? 'Copied' : 'Copy failed');
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(
          function () { reset('Copied'); },
          legacyCopy
        );
      } else {
        legacyCopy();
      }
    });
  });
});
