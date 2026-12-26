
// =====================================
// CRIMINALS — LAUNCH COUNTDOWN
// =====================================

const launchDate = new Date("2027-01-15T10:00:00-05:00");

function updateCountdown() {
  const now = new Date();
  const difference = Math.max(0, launchDate.getTime() - now.getTime());

  const days = Math.floor(difference / (1000 * 60 * 60 * 24));
  const hours = Math.floor((difference / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((difference / (1000 * 60)) % 60);
  const seconds = Math.floor((difference / 1000) % 60);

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
// CRIMINALS — SUPABASE SUBSCRIPTION
// =====================================

// Supabase project configuration
const SUPABASE_URL =
  "https://ejhhhgwqnxzavdngillv.supabase.co";

// Replace this with your Supabase publishable
// key (or legacy anon public key).
const SUPABASE_ANON_KEY = "sb_publishable_VAFTckKBmtmzx9rzKx2AEw_xcjT02sl";

const SUBSCRIBE_ENDPOINT =
  `${SUPABASE_URL}/functions/v1/subscribe`;

const form = document.getElementById("subscribe-form");
const emailInput = document.getElementById("email");
const consentInput = document.getElementById("marketing-consent");
const formMessage = document.getElementById("form-message");
const submitButton = document.getElementById("subscribe-button");

form.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = emailInput.value.trim().toLowerCase();

  if (!email) {
    formMessage.textContent = "Please enter your email address.";
    return;
  }

  if (!consentInput.checked) {
    formMessage.textContent = "Please accept the consent to continue.";
    return;
  }

  if (
    !SUPABASE_ANON_KEY ||
    SUPABASE_ANON_KEY === "PASTE_YOUR_PUBLIC_KEY_HERE"
  ) {
    formMessage.textContent = "Subscription is not configured yet.";
    console.error("Supabase public key is missing.");
    return;
  }

  submitButton.disabled = true;
  submitButton.style.opacity = "0.6";
  formMessage.textContent = "Processing your subscription...";

  try {
    const response = await fetch(SUBSCRIBE_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "apikey": SUPABASE_ANON_KEY
      },
      body: JSON.stringify({
        email: email,
        marketing_consent: true
      })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.message || `Request failed (${response.status})`
      );
    }

    formMessage.textContent =
      "Thank you. Welcome to CRIMINALS.";

    emailInput.value = "";
    consentInput.checked = false;

  } catch (error) {
    console.error("Subscription error:", error);

    formMessage.textContent =
      error.message || "Something went wrong. Please try again.";

  } finally {
    submitButton.disabled = false;
    submitButton.style.opacity = "1";
  }
});
