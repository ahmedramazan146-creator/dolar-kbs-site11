function register() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email.endsWith("@gmail.com")) {
    alert("Email @gmail.com ile bitmeli!");
    return;
  }

  if (password.length < 6) {
    alert("Şifre en az 6 karakter olmalı!");
    return;
  }

  localStorage.setItem("userEmail", email);
  localStorage.setItem("userPassword", password);

  alert("Kayıt başarılı!");
  window.location.href = "login.html";
}

function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;

  const savedEmail = localStorage.getItem("userEmail");
  const savedPassword = localStorage.getItem("userPassword");

  if (email === savedEmail && password === savedPassword) {
    alert("Giriş başarılı!");
  } else {
    alert("Hatalı giriş!");
  }
}