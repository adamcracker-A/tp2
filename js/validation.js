// Fonction commune demandée dans le TP.
function verifier(champ, message) {
  document.querySelector(`#err-${champ.id}`).textContent = message;
  champ.setAttribute("aria-invalid", message ? "true" : "false");
  return message === "";
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*\d).{8,}$/;

const loginForm = document.querySelector("#connexion");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const email = loginForm.querySelector("#email");
    const password = loginForm.querySelector("#password");

    const emailValid = verifier(email, emailRegex.test(email.value.trim()) ? "" : "Adresse e-mail invalide");
    const passwordValid = verifier(password, password.value.length > 0 ? "" : "Veuillez saisir votre mot de passe");

    if (emailValid && passwordValid) {
      window.location.href = "dashboard.html";
    }
  });
}

const registerForm = document.querySelector("#inscription");
if (registerForm) {
  registerForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const nom = registerForm.querySelector("#nom");
    const email = registerForm.querySelector("#email");
    const password = registerForm.querySelector("#password");
    const confirmation = registerForm.querySelector("#confirmation");

    const nomValid = verifier(nom, nom.value.trim().length >= 2 ? "" : "Le nom doit contenir au moins 2 caractères");
    const emailValid = verifier(email, emailRegex.test(email.value.trim()) ? "" : "Adresse e-mail invalide");
    const passwordValid = verifier(password, passwordRegex.test(password.value) ? "" : "8 caractères minimum, dont un chiffre");
    const confirmationValid = verifier(confirmation, confirmation.value === password.value && confirmation.value !== "" ? "" : "Les mots de passe ne correspondent pas");

    if (nomValid && emailValid && passwordValid && confirmationValid) {
      window.location.href = "dashboard.html";
    }
  });
}
