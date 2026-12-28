(function () {
  function initToggle() {
    if (window.jQuery) {
      var $ = window.jQuery;
      $('#toggleSkills').on('click', function () {
        var $btn = $(this);
        var $list = $('#skillsList');
        var isVisible = $list.is(':visible');
        $list.stop(true, true).slideToggle(220);
        $btn.text(isVisible ? 'Show skills' : 'Hide skills');
        $btn.attr('aria-expanded', String(!isVisible));
      });
      return;
    }

    var btn = document.getElementById('toggleSkills');
    var list = document.getElementById('skillsList');
    if (!btn || !list) return;

    btn.addEventListener('click', function () {
      var isHidden = list.style.display === 'none';
      list.style.display = isHidden ? '' : 'none';
      btn.textContent = isHidden ? 'Hide skills' : 'Show skills';
      btn.setAttribute('aria-expanded', String(isHidden));
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initToggle);
  } else {
    initToggle();
  }
})();
