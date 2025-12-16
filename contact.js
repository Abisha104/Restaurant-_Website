  

   // Sticky Navbar Background Change
    $(window).scroll(function(){
      if ($(this).scrollTop() > 50) {
        $('.navbar').addClass('scrolled');
      } else {
        $('.navbar').removeClass('scrolled');
      }
    });
