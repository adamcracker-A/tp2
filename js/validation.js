
function verifier(champ, message) {
    document.querySelector(`#err-${champ.id}`).textContent = message;

    champ.setAttribute("aria-invalid", message ? "true" : "false");

    return message === "";
}

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*\d).{8,}$/;

// CONNEXION
const connexion = document.querySelector("#connexion");

if (connexion) {
    connexion.addEventListener("submit", function(e) {
        e.preventDefault();

        const email = connexion.querySelector("#email");
        const password = connexion.querySelector("#password");

        const validEmail = verifier(
            email,
            emailRegex.test(email.value.trim())
                ? ""
                : "Adresse e-mail invalide"
        );

        const validPassword = verifier(
            password,
            passwordRegex.test(password.value)
                ? ""
                : "8 caractères minimum, dont un chiffre"
        );

        if (validEmail && validPassword) {
            window.location.href = "dashboard.html";
        }
    });
}

// INSCRIPTION
const inscription = document.querySelector("#inscription");

if (inscription) {
    inscription.addEventListener("submit", function(e) {
        e.preventDefault();

        const nom = inscription.querySelector("#nom");
        const email = inscription.querySelector("#email");
        const password = inscription.querySelector("#password");
        const confirmation = inscription.querySelector("#confirmation");

        const validNom = verifier(
            nom,
            nom.value.trim().length >= 2
                ? ""
                : "Le nom doit contenir au moins 2 caractères"
        );

        const validEmail = verifier(
            email,
            emailRegex.test(email.value.trim())
                ? ""
                : "Adresse e-mail invalide"
        );

        const validPassword = verifier(
            password,
            passwordRegex.test(password.value)
                ? ""
                : "8 caractères minimum, dont un chiffre"
        );

        const validConfirmation = verifier(
            confirmation,
            confirmation.value === password.value && confirmation.value !== ""
                ? ""
                : "Les mots de passe ne correspondent pas"
        );

        if (validNom && validEmail && validPassword && validConfirmation) {
            window.location.href = "dashboard.html";
        }
    });
}
