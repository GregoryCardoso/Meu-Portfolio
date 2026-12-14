const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");
const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");
const formError = document.getElementById("formError");
const submitBtn = document.getElementById("submitBtn");

const successModal = document.getElementById("successModal");
const closeSuccessModal = document.getElementById("closeModal");

let triedSubmit = false;

// Funções de validação
function validateName(name) {
    const regex = /^[\p{L}\p{M}\s'.-]+$/u; // letras de qualquer alfabeto (turco, árabe, acentos...)
    return regex.test(name.trim()) && name.trim().length > 0;
}

function validateEmail(email) {
    const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    return regex.test(email.trim());
}

// Checa erros e aplica estilo no botão
function checkErrors() {
    let valid = true;

    // Nome
    if (!validateName(nameInput.value)) {
        if (triedSubmit) nameError.classList.remove("hide");
        nameInput.classList.add("border-red-500");
        nameInput.classList.remove("border-teal-500", "dark:border-teal-500");
        valid = false;
    } else {
        nameError.classList.add("hide");
        nameInput.classList.remove("border-red-500");
        nameInput.classList.add("border-teal-500", "dark:border-teal-500");
    }

    // Email
    if (!validateEmail(emailInput.value)) {
        if (triedSubmit) emailError.classList.remove("hide");
        emailInput.classList.add("border-red-500");
        emailInput.classList.remove("border-teal-500", "dark:border-teal-500");
        valid = false;
    } else {
        emailError.classList.add("hide");
        emailInput.classList.remove("border-red-500");
        emailInput.classList.add("border-teal-500", "dark:border-teal-500");
    }

    // Mensagem
    if (messageInput.value.trim() === "") {
        if (triedSubmit) messageError.classList.remove("hide"); // mostra a mensagem
        messageInput.classList.add("border-red-500");
        messageInput.classList.remove("border-teal-500", "dark:border-teal-500");
        valid = false;
    } else {
        messageError.classList.add("hide"); // esconde a mensagem
        messageInput.classList.remove("border-red-500");
        messageInput.classList.add("border-teal-500", "dark:border-teal-500");
    }

    // Mensagem geral e botão
    if (!valid && triedSubmit) {
        formError.classList.remove("hide");
        submitBtn.classList.add("bg-gray-400", "cursor-not-allowed", "opacity-50");
        submitBtn.classList.remove("bg-teal-600");
    } else {
        formError.classList.add("hide");
        submitBtn.classList.remove("bg-gray-400", "cursor-not-allowed", "opacity-50");
        submitBtn.classList.add("bg-teal-600");
    }

    return valid;
}

// Evento submit
form.addEventListener("submit", async (e) => {
    e.preventDefault();
    triedSubmit = true;

    if (!checkErrors()) return;

    // Envio AJAX
    const formData = new FormData();
    formData.append("name", nameInput.value.trim());
    formData.append("email", emailInput.value.trim());
    formData.append("message", messageInput.value.trim());

    // evita envios duplicados enquanto espera a resposta
    submitBtn.disabled = true;
    submitBtn.textContent = window.i18n.t("form.sending");

    try {
        const response = await fetch("https://formspree.io/f/xjkaoewd", {
            method: "POST",
            body: formData,
            headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
            // Mostrar modal de sucesso
            successModal.classList.remove("hidden");

            // Resetar formulário
            form.reset();
            triedSubmit = false;

            // Resetar bordas e esconder mensagens de erro
            [nameInput, emailInput, messageInput].forEach(input => {
                input.classList.remove("border-red-500");
                input.classList.add("border-teal-500", "dark:border-teal-500");
            });

            [nameError, emailError, messageError].forEach(span => span.classList.add("hide"));

            // Resetar botão
            submitBtn.classList.remove("bg-gray-400", "cursor-not-allowed", "opacity-50");
            submitBtn.classList.add("bg-teal-600");
        } else {
            alert(window.i18n.t("form.failed"));
        }
    } catch (error) {
        alert(window.i18n.t("form.network"));
    } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = window.i18n.t("form.submit");
    }
});

// Fechar modal de sucesso
closeSuccessModal.addEventListener("click", () => successModal.classList.add("hidden"));

// Checar erros enquanto digita depois da primeira tentativa
[nameInput, emailInput, messageInput].forEach(input => {
    input.addEventListener("input", () => {
        if (triedSubmit) checkErrors();
    });
});
