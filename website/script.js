function login() {
  let user = document.getElementById("username").value;
  let pass = document.getElementById("password").value;

  if (user && pass) {
    document.getElementById("loginPage").classList.add("hidden");
    document.getElementById("mainApp").classList.remove("hidden");
  } else {
    alert("Please enter username and password");
  }
}

function logout() {
  location.reload();
}

function showPage(pageId) {
  let pages = document.querySelectorAll(".page");
  pages.forEach(p => p.classList.add("hidden"));

  document.getElementById(pageId).classList.remove("hidden");
}

function sendMessage() {
  let input = document.getElementById("chatInput");
  let box = document.getElementById("chatBox");

  if (input.value !== "") {
    let msg = document.createElement("div");
    msg.textContent = "You: " + input.value;
    box.appendChild(msg);
    input.value = "";
  }
}