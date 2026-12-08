// 1. Mobilmeny (finns på alla tre sidorna)
const menuButton = document.getElementById("menu-button");
const mainNav = document.getElementById("main-nav");

if (menuButton && mainNav) {
  menuButton.addEventListener("click", function () {
    mainNav.classList.toggle("open");
  });
}

// 2. Bokningsformulär (finns på booking.html)
const bookingForm = document.getElementById("booking-form");
const confirmationBox = document.getElementById("confirmation-box");

if (bookingForm) {
  bookingForm.addEventListener("submit", function (event) {
    event.preventDefault();

    // Hämta fälten
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const dateInput = document.getElementById("date");
    const timeInput = document.getElementById("time");
    const guestsInput = document.getElementById("guests");

    // Hämta felmeddelande-platserna
    const nameError = document.getElementById("name-error");
    const emailError = document.getElementById("email-error");
    const dateError = document.getElementById("date-error");
    const guestsError = document.getElementById("guests-error");

    // Nollställ gamla fel först
    nameError.textContent = "";
    emailError.textContent = "";
    dateError.textContent = "";
    guestsError.textContent = "";
    nameInput.classList.remove("input-error");
    emailInput.classList.remove("input-error");
    dateInput.classList.remove("input-error");
    guestsInput.classList.remove("input-error");

    let isValid = true;

    // Kontrollera namn
    if (nameInput.value.trim() === "") {
      nameError.textContent = "Fyll i ditt namn";
      nameInput.classList.add("input-error");
      isValid = false;
    }

    // Kontrollera e-post
    if (!emailInput.value.includes("@") || !emailInput.value.includes(".")) {
      emailError.textContent = "Fyll i en giltig e-postadress";
      emailInput.classList.add("input-error");
      isValid = false;
    }

    // Kontrollera datum
    if (dateInput.value === "") {
      dateError.textContent = "Välj ett datum";
      dateInput.classList.add("input-error");
      isValid = false;
    }

    // Kontrollera antal personer (1–8)
    const guestsNumber = Number(guestsInput.value);
    if (guestsInput.value === "" || guestsNumber < 1 || guestsNumber > 8) {
      guestsError.textContent = "Ange 1–8 personer";
      guestsInput.classList.add("input-error");
      isValid = false;
    }

    // Om allt är rätt ifyllt: dölj formuläret och visa grön bekräftelse
    if (isValid) {
      bookingForm.hidden = true;
      confirmationBox.hidden = false;
      confirmationBox.textContent =
        "Tack " +
        nameInput.value.trim() +
        "! Vi har tagit emot din bokning för " +
        guestsNumber +
        " personer den " +
        dateInput.value +
        " kl " +
        timeInput.value +
        ". Du får en bekräftelse på " +
        emailInput.value.trim() +
        ".";
    }
  });
}
