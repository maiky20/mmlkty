function showSection(section) {
    // إخفاء جميع الأقسام
    document.getElementById('main-menu').style.display = section === 'home' ? 'flex' : 'none';
    document.getElementById('home-intro').style.display = section === 'home' ? 'block' : 'none';
    document.querySelectorAll('.page-section').forEach(s => s.style.display = 'none');
    if (section !== 'home') {
        var sec = document.getElementById(section + '-section');
        if (sec) sec.style.display = 'block';
    }
    // إغلاق نافذة الرتب إذا فتحت
    document.getElementById('ranksModal').style.display = 'none';
}
function showRanks() {
    document.getElementById('ranksModal').style.display = 'block';
}
function toggleTheme() {
    document.body.classList.toggle('light');
    updateThemeBtn();
}

function updateThemeBtn() {
    const btn = document.getElementById('themeBtn');
    if(document.body.classList.contains('light')) {
        btn.innerHTML = '🌙 الوضع المظلم';
    } else {
        btn.innerHTML = '☀️ الوضع النهاري';
    }
}

window.onload = function() {
    showSection('home');
    updateThemeBtn();
};
// كود النقابة
let unionMembers = [];

function askCode() {
    var code = prompt("ادخل كود إضافة أو إزالة الأعضاء:");
    if (code === "30/5") {
        var action = prompt("اختر العملية:\n1 - إضافة عضو\n2 - إزالة عضو");
        if (action === "1") {
            var name = prompt("اكتب لقب العضو لإضافته:");
            if (!name || name.trim() === "") return;
            name = name.trim();
            if (unionMembers.includes(name)) {
                alert("خطأ: تم تسجيل هذا اللقب من قبل.");
            } else {
                unionMembers.push(name);
                alert("تم تسجيل اللقب بنجاح.");
            }
        } else if (action === "2") {
            var name = prompt("اكتب لقب العضو لإزالته:");
            if (!name || name.trim() === "") return;
            name = name.trim();
            var idx = unionMembers.indexOf(name);
            if (idx === -1) {
                alert("لم يتم العثور على هذا اللقب.");
            } else {
                unionMembers.splice(idx, 1);
                alert("تم إزالة هذا العضو.");
            }
        }
    } else if (code !== null) {
        alert("الكود غير صحيح");
    }
}
// تغيير صاحب الرتبة في التصنيفات
function changeRank(btn) {
    var code = prompt("ادخل كود تغيير صاحب الرتبة:");
    if (code === "13/12") {
        var owner = prompt("اكتب اسم صاحب التصنيف الجديد:");
        if (owner && owner.trim() !== "") {
            var span = btn.parentElement.querySelector('.rank-owner');
            span.textContent = " - " + owner;
        }
    } else if (code !== null) {
        alert("الكود غير صحيح");
    }
}
