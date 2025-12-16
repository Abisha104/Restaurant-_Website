  // On initial page load, hide preloader after content loads
  window.addEventListener("load", function(){
    document.getElementById("preloader").classList.add("hidden");
  });

  // Show preloader when any link (<a>) is clicked
  document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", function(e) {
      const target = this.getAttribute("href");

      // Ignore empty or hash links
      if (target && target !== "#" && target !== "javascript:void(0)") {
        e.preventDefault(); // stop default navigation
        document.getElementById("preloader").classList.remove("hidden");

        // Delay navigation until animation shows
        setTimeout(() => {
          window.location.href = target;
        }, 500); // 0.4s delay
      }
    });
  });


    // Sticky Navbar Background Change
    $(window).scroll(function(){
      if ($(this).scrollTop() > 50) {
        $('.navbar').addClass('scrolled');
      } else {
        $('.navbar').removeClass('scrolled');
      }
    });


function restartAnimation() {
    const elements = document.querySelectorAll('.slide-text');
    elements.forEach((el, index) => {
      el.style.animation = 'none'; // reset
      el.offsetHeight; // trigger reflow
      el.style.animation = `slideIn 1.5s forwards`;
      el.style.animationDelay = `${index * 0.3}s`; // staggered delay
    });
  }

  // Initial run
  restartAnimation();

  // Repeat every 10 seconds
  setInterval(restartAnimation, 15000);


  $(document).ready(function(){
  $(".menu-tabs button").on("click", function(){
      
    // remove active class from all tabs
    $(".menu-tabs button").removeClass("active");
    $(this).addClass("active");

    // remove active class from all menu grids
    $(".menu-grid").removeClass("active");

    // get target grid
    const target = $(this).data("target");
    $(target).addClass("active");
  });
});


     // Create grid with last two stacked
        foodGrid.innerHTML = `
          <div class="grid-item"><img src="${imgs[0]}" alt=""></div>
          <div class="grid-item"><img src="${imgs[1]}" alt=""></div>
          <div class="grid-item stack">
            <img src="${imgs[2]}" alt="">
            <img src="${imgs[3]}" alt="">
          </div>
        `;

        

   // Sticky Navbar Background Change
    $(window).scroll(function(){
      if ($(this).scrollTop() > 50) {
        $('.navbar').addClass('scrolled');
      } else {
        $('.navbar').removeClass('scrolled');
      }
    });



       $(document).ready(function(){
      $(".menu-tabs button").hover(function(){
        $(".menu-tabs button").removeClass("active");
        $(this).addClass("active");

        $(".menu-grid").removeClass("active");
        var target = $(this).data("target");
        $(target).addClass("active");
      });
    });



    $(function () {
    // Date Picker
    $("#datePicker").datepicker({
        showAnim: "slideDown",
        dateFormat: "dd-mm-yy",
    });

    // Time Picker
    $('#timePicker').timepicker({
        timeFormat: 'h:mm p',
        interval: 30,
        startTime: '10:00',
        dynamic: false,
        dropdown: true,
        scrollbar: true
    });

    // Menu Tabs
    $(".menu-tabs button").click(function () {
        $(".menu-tabs button").removeClass("active");
        $(this).addClass("active");

        let target = $(this).data("target");

        $(".menu-grid").hide();
        $(target).show();
    });

    // Show only special section first
    $(".menu-grid").hide();
    $("#special").show();
});


 $(document).ready(function () {

    $("#datePicker").datepicker({
      minDate: 0,
      dateFormat: "dd-mm-yy"
    });

    $("#timePicker").timepicker({
      timeFormat: 'h:mm p',
      interval: 30,
      minTime: '10:00am',
      maxTime: '11:00pm',
      dropdown: true,
      scrollbar: true
    });

  });



       