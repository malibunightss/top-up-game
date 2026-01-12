function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;
  let error = document.getElementById("error");

  // akun default
  if (user === "admin" && pass === "123456") {
    alert("Login berhasil!");
    window.location.href = "home.html";
  } else {
    error.innerText = "Username atau password salah!";
  }
}

function register() {
  alert("Pendaftaran berhasil! Silakan login.");
  window.location.href = "index.html";
}

function addCart() {
  localStorage.uid = uid.value;
  localStorage.sid = sid.value;
  localStorage.dm = diamond.options[diamond.selectedIndex].text;
  localStorage.price = diamond.value;
  window.location.href = "cart.html";
}

function pay() {
  alert("Pembayaran berhasil!");
  window.location.href = "invoice.html";
}
