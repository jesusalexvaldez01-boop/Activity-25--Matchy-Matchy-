$(document).ready(function() {
  $('img').click(function() {
    matchy = $(this).attr('src');
    mat = $(this).attr('data-alt-src');
    
   
    $(this).attr('src', mat);
    $(this).attr('data-alt-src', matchy);
  });
});
