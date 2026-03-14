// Hiệu ứng thông báo tự động biến mất sau 3 giây
document.addEventListener('DOMContentLoaded', function() {
    const alerts = document.querySelectorAll('.alert');
    alerts.forEach(function(alert) {
        setTimeout(function() {
            alert.style.display = 'none';
        }, 3000);
    });
});

console.log('TravelMate Frontend Script Loaded!');