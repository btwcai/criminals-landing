
// =====================================
// CRIMINALS — LAUNCH COUNTDOWN
// =====================================

// Fecha provisional: 10 días desde el primer lanzamiento.
// Después la sustituiremos por una fecha fija.
const launchDate = new Date("2027-01-02T10:00:00-05:00");

function updateCountdown() {
  const now = new Date();
  const difference = launchDate.getTime() - now.getTime();

  const safeDifference = Math.max(0, difference);

  const days = Math.floor(safeDifference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((safeDifference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((safeDifference / (1000 * 60)) % 60);
  const seconds = Math.floor((safeDifference / 1000) % 60);

  document.getElementById("days").textContent =
    String(days).padStart(2, "0");

  document.getElementById("hours").textContent =
    String(hours).padStart(2, "0");

  document.getElementById("minutes").textContent =
    String(minutes).padStart(2, "0");

  document.getElementById("seconds").textContent =
    String(seconds).padStart(2, "0");
}

updateCountdown();
setInterval(updateCountdown, 1000);


// =====================================
// CRIMINALS — SUBSCRIPTION FORM
// =====================================

const form = document.getElementById("subscribe-form");
const emailInput = document.getElementById("email");
const formMessage = document.getElementById("form-message");
const submitButton = document.getElementById("subscribe-button");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const email = emailInput.value.trim();

  if (!email) {
    formMessage.textContent = "Please enter your email address.";
    return;
  }

  formMessage.textContent =
    "Subscription system coming soon. Stay tuned.";

  emailInput.value = "";
});
