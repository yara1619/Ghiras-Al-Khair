$(document).ready(function() {
    
    // ضبط الهيدر عند التمرير
    $(window).scroll(function() {
        if ($(this).scrollTop() > 100) {
            $('.navbar').addClass('scrolled shadow-sm');
        } else {
            $('.navbar').removeClass('scrolled shadow-sm');
        }
    });

    // إغلاق قائمة الموبايل عند الضغط على الروابط
    $('.navbar-nav .nav-link, .donate-link').on('click', function(){
        if ($('.navbar-toggler').is(':visible')) {
            $('.navbar-collapse').collapse('hide');
        }
    });

    // عداد الإنجازات
    var animated = false;
    $(window).scroll(function() {
        if ($('#stats').length > 0) {
            var top_of_element = $('#stats').offset().top;
            var bottom_of_screen = $(window).scrollTop() + $(window).innerHeight();

            if (bottom_of_screen > top_of_element && !animated) {
                $('.stat-number').each(function() {
                    $(this).prop('Counter', 0).animate({
                        Counter: $(this).attr('data-target')
                    }, {
                        duration: 3000,
                        easing: 'swing',
                        step: function(now) {
                            $(this).text(Math.ceil(now).toLocaleString());
                        }
                    });
                });
                animated = true;
            }
        }
    });

    // فورم التواصل
    $('#mainContactForm').submit(function(e) {
        e.preventDefault();
        alert('تم إرسال رسالتك لفريق غراس الخير، شكراً لك.');
        this.reset();
    });

  
});