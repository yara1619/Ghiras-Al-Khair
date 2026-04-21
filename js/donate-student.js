$(document).ready(function() {

    // التعامل مع كروت مبالغ التبرع
    $('.amount-card').on('click', function() {
        $('.amount-card').removeClass('active');
        $(this).addClass('active');

        let selectedAmount = $(this).data('amount');
        $('#customAmount').val(selectedAmount);
    });

    //  إذا كتب المستخدم مبلغاً مخصصاً، نلغي تحديد الكروت
    $('#customAmount').on('input', function() {
        $('.amount-card').removeClass('active');
    });

    //  معالجة إرسال نموذج التبرع 
    $('#donationForm').on('submit', function(e) {
        e.preventDefault();

        // تحديد الزر
        let submitBtn = $(this).find('button[type="submit"]');

        // إزالة تأثير النبض 
        submitBtn.removeClass('pulse-animation');
        
        // تحويل الزر لحالة التحميل (تعطيل الضغط وتغيير النص)
        submitBtn.prop('disabled', true).html('<i class="fas fa-spinner fa-spin ml-2"></i> جاري التأكيد...');

        // وقت معالجة التبرع
        setTimeout(function() {
            // إخفاء نموذج التبرع 
            $('#donationForm').fadeOut(400, function() {
                // إظهار الخلفية المعتمة والرسالة 
                $('#overlay').fadeIn(300);
                $('#successMessage').fadeIn(500);

                // التحويل التلقائي للصفحة الرئيسية بعد 3.5 ثانية
                setTimeout(function() {
                    window.location.href = 'index.html';
                }, 3500);
            });
        }, 1200);
    });
});