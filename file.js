// ========== WELCOME PROMPT ON PAGE LOAD ==========
document.addEventListener("DOMContentLoaded", function () {
  let visitorName = prompt("Welcome to Stitch & Bloom 🌸\nPlease enter your name:");

  if (visitorName) {
    alert("Hello " + visitorName + "! Enjoy shopping 🧶");
  } else {
    alert("Welcome Guest! Enjoy exploring our crochet world 💖");
  }

  // ========== ADD TO CART BUTTON ==========
  let cartButtons = document.querySelectorAll(".add-to-cart");

  cartButtons.forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      let user = prompt("Enter your name to add item to cart:");

      if (user) {
        alert("Thank you " + user + "! Item added to cart 🛒");
      } else {
        alert("Item not added. Name is required.");
      }
    });
  });

  // ========== REVIEW FORM VALIDATION ==========
  let form = document.querySelector(".B");

  form.addEventListener("submit", function (e) {
    let name = document.getElementById("name").value;
    let message = document.getElementById("message").value;

    if (name === "" || message === "") {
      e.preventDefault();
      alert("Please fill all fields before submitting your review ⭐");
    } else {
      alert("Thank you for your lovely review 💐");
    }
  });
});
