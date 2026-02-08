// ===== Overlay للانتقال السلس =====
const overlay = document.getElementById('fadeOverlay');
if (overlay) {
  overlay.style.position = 'fixed';
  overlay.style.top = 0;
  overlay.style.left = 0;
  overlay.style.width = '100%';
  overlay.style.height = '100%';
  overlay.style.background = '#fff6f8';
  overlay.style.opacity = 0;
  overlay.style.transition = 'opacity 0.6s ease';
  overlay.style.zIndex = 999;
  overlay.style.pointerEvents = 'none'; // يسمح للأزرار بالضغط قبل الانتقال
}

// ===== Buttons =====
const yesBtn = document.getElementById('yesBtn');
const noBtn = document.getElementById('noBtn');
const nextBtn = document.getElementById('nextBtn');

// ===== دالة الانتقال السلس =====
function goToPage(url) {
  if (overlay) {
    overlay.style.pointerEvents = 'all'; // يمسك كل الضغطات الآن
    overlay.style.opacity = 1;           // fade-out
  }
  setTimeout(() => {
    window.location.href = url;
  }, 600);
}

// ===== أزرار الصفحة الأولى =====
if (yesBtn) yesBtn.addEventListener('click', () => goToPage('yes.html'));
if (noBtn) noBtn.addEventListener('click', () => goToPage('no.html'));

// ===== زر Next =====
if (nextBtn) nextBtn.addEventListener('click', () => goToPage('loading.html'));

// ===== الصفحة الأولى: تغيير الملصق حسب المؤشر =====
const sticker = document.getElementById('mainSticker');
const defaultSticker = "https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExazQ3Yno4NjBnOThlNXo2cjZzbGFibGV1aTc1b3g0ZXk0cnFyNmZ0aCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/dtLSfOASBonBFCuej7/giphy.gif";
if (sticker && yesBtn && noBtn) {
  function distance(mouseX, mouseY, element) {
    const rect = element.getBoundingClientRect();
    const elemX = rect.left + rect.width/2;
    const elemY = rect.top + rect.height/2;
    return Math.hypot(mouseX - elemX, mouseY - elemY);
  }

  document.addEventListener('mousemove', (e) => {
    const dYes = distance(e.clientX, e.clientY, yesBtn);
    const dNo = distance(e.clientX, e.clientY, noBtn);

    if(dYes < 150) {
      sticker.src = yesSticker;
      sticker.style.transform = "scale(1.1)";
    } else if(dNo < 150) {
      sticker.src = noSticker;
      sticker.style.transform = "scale(1.1) rotate(-10deg)";
    } else {
      sticker.src = defaultSticker;
      sticker.style.transform = "scale(1) rotate(0deg)";
    }
  });
}

// ===== fade-in عند تحميل الصفحة =====
window.onload = () => {
  document.body.style.opacity = 1;
};