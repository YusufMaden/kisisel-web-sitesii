// Mobil menü açma ve kapatma
const menuToggle = document.querySelector("#menuToggle");
const navLinks = document.querySelector("#navLinks");

menuToggle.addEventListener("click", function () {
  const menuAcik = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", menuAcik);
});

// Menü bağlantısına tıklanınca mobil menüyü kapat
navLinks.querySelectorAll("a").forEach(function (link) {
  link.addEventListener("click", function () {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// İletişim formunda temel alan doğrulama
const contactForm = document.querySelector("#contactForm");
const formMessage = document.querySelector("#formMessage");

contactForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const subject = document.querySelector("#subject").value.trim();
  const message = document.querySelector("#message").value.trim();

  if (name.length < 2) {
    showMessage("Ad soyad en az 2 karakter olmalıdır.", false);
    return;
  }

  // Tarayıcının e-posta alanı kontrolüne ek olarak basit bir kontrol
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showMessage("Geçerli bir e-posta adresi yazmalısın.", false);
    return;
  }

  if (subject.length < 3) {
    showMessage("Konu alanı en az 3 karakter olmalıdır.", false);
    return;
  }

  if (message.length < 10) {
    showMessage("Mesaj alanı en az 10 karakter olmalıdır.", false);
    return;
  }

  showMessage("Form kontrolü başarılı. Bu örnek sitede mesaj sunucuya gönderilmiyor.", true);
  contactForm.reset();
});

function showMessage(text, success) {
  formMessage.textContent = text;
  formMessage.className = success ? "form-message success" : "form-message error";
}
