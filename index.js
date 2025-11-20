const nameInput = document.getElementById("name");
const email = document.getElementById("email");
const telephoneNumber = document.getElementById("telephone-num");
const nextBtn = document.getElementById("next-btn");

const requiredName = document.getElementById("req-name");
const requiredEmail = document.getElementById("req-email");
const requiredNum = document.getElementById("req-num");

nextBtn.addEventListener("click", () => {
  let valid = true;

  // Name validation
  if (nameInput.value.trim() === "") {
    nameInput.style.borderColor = "red";
    requiredName.classList.remove("hidden");
    valid = false;
  } else {
    nameInput.style.borderColor = "black";
    requiredName.classList.add("hidden");
  }

  // Email validation
  if (email.value.trim() === "") {
    email.style.borderColor = "red";
    requiredEmail.classList.remove("hidden");
    valid = false;
  } else if (!email.value.includes("@")) {
    alert("Please input a valid email");
    valid = false;
  } else {
    email.style.borderColor = "black";
    requiredEmail.classList.add("hidden");
  }

  // Telephone validation
  if (telephoneNumber.value.trim() === "") {
    telephoneNumber.style.borderColor = "red";
    requiredNum.classList.remove("hidden");
    valid = false;
  } else {
    telephoneNumber.style.borderColor = "black";
    requiredNum.classList.add("hidden");
  }

  if (valid) {
    window.location.href = "index2.html";
  }
});
