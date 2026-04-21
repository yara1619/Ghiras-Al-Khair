$(document).ready
$('.amount-card').on('click', function() {
    $('.amount-card').removeClass('active');
    $(this).addClass('active');
    $('#customAmount').val($(this).data('amount'));
});

// عند الضغط على مبلغ مخصص، أزل الاكتف من الكروت
$('#customAmount').on('input', function() {
    $('.amount-card').removeClass('active');
});
$('#donationForm').on('submit', function(e) {
    e.preventDefault();

    //  إخفاء الفورم بالكامل 
    $(this).fadeOut(300);

    //إظهار الرسالة 
    setTimeout(function() {
        $('#successMessage').fadeIn(500);
    }, 400);

    //  تحويل المستخدم للصفحة الرئيسية بعد 3 ثواني
    setTimeout(function() {
        window.location.href = 'index.html';
    }, 4000);
});