function login() {
  const user = document.getElementById("user").value;
  const pass = document.getElementById("pass").value;

  if (user.toLowerCase() === "lewis2324" && pass === "Joseystella12") {
    window.location.href = "iglu.html";
  } else {
    alert("Pingüino no registrado 🐧");
  }
}