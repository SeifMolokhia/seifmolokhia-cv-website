document.addEventListener("DOMContentLoaded", function () {
  const header = document.querySelector("header");

  const welcomeText = document.createElement("p");
  welcomeText.textContent = "Welcome to my interactive CV webpage!";
  welcomeText.id = "welcome-message";
  header.appendChild(welcomeText);

  const themeButton = document.createElement("button");
  themeButton.textContent = "Toggle Dark Mode";
  themeButton.id = "theme-toggle";
  header.appendChild(themeButton);

  themeButton.addEventListener("click", function () {
    document.body.classList.toggle("dark-mode");
  });

  const sections = document.querySelectorAll("section");

  sections.forEach(function (section) {
    const button = document.createElement("button");
    button.textContent = "Show / Hide";
    button.classList.add("toggle-btn");

    section.insertBefore(button, section.children[1]);

    button.addEventListener("click", function () {
      const elements = Array.from(section.children).slice(2);

      elements.forEach(function (element) {
        if (element.style.display === "none") {
          element.style.display = "block";
        } else {
          element.style.display = "none";
        }
      });
    });
  });

  const contactSection = document.querySelector("#contact");
  if (contactSection) {
    const form = document.createElement("form");
    form.id = "contact-form";

    form.innerHTML = `
      <label for="name">Name:</label><br>
      <input type="text" id="name" name="name"><br><br>

      <label for="email">Email:</label><br>
      <input type="text" id="email" name="email"><br><br>

      <label for="message">Message:</label><br>
      <textarea id="message" name="message"></textarea><br><br>

      <button type="submit">Send</button>
      <p id="form-message"></p>
    `;

    contactSection.appendChild(form);

    const formMessage = document.getElementById("form-message");

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("name").value.trim();
      const email = document.getElementById("email").value.trim();
      const message = document.getElementById("message").value.trim();

      if (name === "" || email === "" || message === "") {
        formMessage.textContent = "Please fill in all fields.";
        formMessage.style.color = "red";
        return;
      }

      if (!email.includes("@") || !email.includes(".")) {
        formMessage.textContent = "Please enter a valid email.";
        formMessage.style.color = "red";
        return;
      }

      formMessage.textContent = "Message sent successfully!";
      formMessage.style.color = "green";

      form.reset();
    });
  }
});