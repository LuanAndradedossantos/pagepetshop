document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contactForm");
    const successBox = document.getElementById("successMessage");

    form.addEventListener("submit", (event) => {
        event.preventDefault(); // Impede o envio real do formulário
        
        let isValid = true;

        // Captura dos Elementos
        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const petType = document.getElementById("petType");
        const message = document.getElementById("message");

        // Captura dos Spans de Erro
        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const petError = document.getElementById("petError");
        const msgError = document.getElementById("msgError");

        // Reset dos estados anteriores
        resetValidation([name, email, petType, message], [nameError, emailError, petError, msgError]);

        // Validação do Nome
        if (name.value.trim() === "") {
            setError(name, nameError);
            isValid = false;
        }

        // Validação do E-mail (RegEx básico)
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailPattern.test(email.value.trim())) {
            setError(email, emailError);
            isValid = false;
        }

        // Validação do Dropdown de Pet
        if (petType.value === "") {
            setError(petType, petError);
            isValid = false;
        }

        // Validação da Mensagem
        if (message.value.trim().length < 5) {
            setError(message, msgError);
            isValid = false;
        }

        // Se passar em todas as validações no Front-End
        if (isValid) {
            form.reset(); // Limpa os campos
            successBox.classList.remove("hidden"); // Mostra caixa de sucesso
            
            // Oculta a mensagem de sucesso automaticamente após 5 segundos
            setTimeout(() => {
                successBox.classList.add("hidden");
            }, 5000);
        }
    });

    function setError(inputElement, errorSpan) {
        inputElement.parentElement.classList.add("invalid");
        errorSpan.style.display = "block";
    }

    function resetValidation(inputs, errors) {
        inputs.forEach(input => input.parentElement.classList.remove("invalid"));
        errors.forEach(error => error.style.display = "none");
    }
});
