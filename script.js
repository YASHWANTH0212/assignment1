$(document).ready(function () {
  $('#toggleSkills').on('click', function () {
    const $list = $('#skillsList');
    const isVisible = $list.is(':visible');
    $list.slideToggle(220);
    $(this).text(isVisible ? 'Show skills' : 'Hide skills');
  });
});
