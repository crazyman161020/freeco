(function () {
    "use strict"; AOS.init({ ease: 'slide', once: true }); var rellax = function () { var rellax = new Rellax('.rellax', { speed: -2, center: false, wrapper: null, round: true, vertical: true, horizontal: false }); }
    rellax(); var slider = function () { var carouselSlider = document.querySelectorAll('.carousel-testimony'); if (carouselSlider.length > 0) { var testimonySlider = tns({ container: '.carousel-testimony', items: 1, mode: 'carousel', autoplay: true, animateIn: 'tns-fadeIn', animateOut: 'tns-fadeOut', speed: 700, nav: true, gutter: 20, controls: false, autoplayButtonOutput: false, responsive: { 0: { items: 1, gutter: 0 }, 600: { items: 2, gutter: 20 }, 1000: { items: 3, gutter: 20 } } }); } }
    slider(); var counter = function () {
        function countUp(elem) {
            var current = elem.innerHTML; var timeIntervalBeforeIncrement = 2000 / elem.getAttribute("data-count")
            var interval = setInterval(increase, timeIntervalBeforeIncrement); function increase() { elem.innerHTML = current++; if (current > elem.getAttribute("data-count")) { clearInterval(interval); } }
        }
        var span = document.querySelectorAll("[id^='count']"); var i = 0; for (i = 0; i < span.length; i++) { countUp(span[i]); }
    }
    var elements; var windowHeight; function init() { elements = document.querySelectorAll('.ftco-counter-section'); windowHeight = window.innerHeight; }
    function checkPosition() { var i; for (i = 0; i < elements.length; i++) { var element = elements[i]; var positionFromTop = elements[i].getBoundingClientRect().top; if (positionFromTop - windowHeight <= 0) { if (!element.classList.contains('viewed')) { element.classList.add('viewed'); counter(); } else { if (element.classList.contains('viewed')) { } } } } }
    window.addEventListener('scroll', checkPosition); window.addEventListener('resize', init); init(); checkPosition()
    const lightbox = GLightbox({ touchNavigation: true, loop: true, autoplayVideos: true });
})()

// Toggle the Query Form
$(document).ready(function () {
    // let's Hide Items
    $(".cc-contactpop form").hide();
    $(".cc-contactpop i").hide();
    $(".cc-contactpop p").hide();
    $(".cc-contactpop span").show();
    // Show on elements ".slideDown"
    $(".cc-contactpop").click(function () {
        $(".cc-contactpop form").slideDown(500)
        $(".cc-contactpop p").slideDown(500)
        $(".cc-contactpop i").slideDown(500)
        $(".cc-contactpop span").slideUp(500);

    });
    // Close Hidden Part
    $(".cc-contactpop i").click(function () {
        $(this).slideUp(500)
        $(".cc-contactpop p").slideUp(500)
        $(".cc-contactpop form").slideUp(500)
        $(".cc-contactpop span").slideDown(500)
        return false
    });

});

// Form Data Handling

// Make an object out of the form fields
$.fn.serializeObject = function () {
    var o = {};
    var a = this.serializeArray();
    $.each(a, function () {
        if (o[this.name]) {
            if (!o[this.name].push) {
                o[this.name] = [o[this.name]];
            }
            o[this.name].push(this.value || '');
        } else {
            o[this.name] = this.value || '';
        }
    });
    return o;
};

let $form = $('form#myForm')
// let url = 'https://script.google.com/macros/s/AKfycbz-LeZuMkkWqiq5aHlON0gJK0aiEOhKLjw9uj9YnJCJzDnPxNd1/exec'
let url = 'https://script.google.com/macros/s/AKfycbwNjTWADDMWjXizoGEj9XMJFwMdV5IXyTaeE8-lbGzSp35ijY1v/exec'

// Send form data to the Google Sheets
$('#submit-form').on('click', function (e) {
    e.preventDefault();
    console.log($form.serializeObject())
    // console.log(JSON.stringify($('#myForm').serializeObject()));

    var jqxhr = $.ajax({
        url: url,
        method: "GET",
        dataType: "json",
        data: $form.serializeObject()
    }).success(
        // do something
        alert("Your query has been submitted.")
    );
})

