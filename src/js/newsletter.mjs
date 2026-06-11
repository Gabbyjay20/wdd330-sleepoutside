const form = document.querySelector("#newsletter-form");
const emailInput = document.querySelector("#newsletter-email");
const message = document.querySelector("#newsletter-message");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = emailInput.value.trim();

    const subscribers =
      JSON.parse(localStorage.getItem("newsletterSubscribers")) || [];

    subscribers.push(email);

    localStorage.setItem(
      "newsletterSubscribers",
      JSON.stringify(subscribers)
    );

    message.textContent =
      "Thank you for subscribing to our newsletter!";

    form.reset();
  });
}