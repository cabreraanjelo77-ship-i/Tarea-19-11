
emailjs.init("yr6XC-OXVdKhRXeUy");

// Capturar todos los formularios
const formularios = document.querySelectorAll(".formulario");

// Enviar cada formulario por EmailJS
formularios.forEach(form => {
    form.addEventListener("submit", function (e) {
        e.preventDefault();

        const formData = new FormData(form);
        let datos = {};

        formData.forEach((value, key) => {
            datos[key] = value;
        });

        emailjs.send("service_wlk3l6o", "template_cdx6agq", datos)
            .then(() => {
                alert("📨 Formulario enviado correctamente 😎");
                form.reset();
            })
            .catch((error) => {
                alert("❌ Error enviando el formulario.");
                console.log(error);
            });
    });
});

// Animación botones
const botones = document.querySelectorAll('.btn');
botones.forEach(btn => {
    btn.addEventListener('mouseover', () => btn.style.boxShadow = "0 0 15px white");
    btn.addEventListener('mouseout', () => btn.style.boxShadow = "none");
});
