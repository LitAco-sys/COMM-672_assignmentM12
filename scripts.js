$(document).ready(function() {

  // OPEN any team modal
  $('.about-block a').click(function(e) {
    e.preventDefault();

    let modalID = $(this).attr('href');
    $(modalID).fadeIn();
  });

  // CLOSE modal when clicking X
  $('.close-btn').click(function(e) {
    e.preventDefault();
    $(this).closest('.modal').fadeOut();
  });

  // CLOSE when clicking outside modal box
  $('.modal').click(function(e) {
    if ($(e.target).is('.modal')) {
      $(this).fadeOut();
    }
  });

});

$(document).ready(function() {

  $(".accordion-content").hide();

  $(".accordion-header").click(function() {

    let content = $(this).next(".accordion-content");

    if (content.is(":visible")) {
      content.slideUp();
    } 
    else {
      $(".accordion-content").slideUp();
      content.slideDown();
    }

  });

});

$(document).ready(function() {

  $(window).on("scroll", function() {
    console.log($(this).scrollTop()); // debug check

    if ($(this).scrollTop() > 200) {
      $("#backToTop").fadeIn();
    } else {
      $("#backToTop").fadeOut();
    }
  });

  $("#backToTop").on("click", function() {
    $("html, body").animate({ scrollTop: 0 }, 500);
  });

});