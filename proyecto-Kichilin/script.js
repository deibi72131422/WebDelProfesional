document.addEventListener("DOMContentLoaded", function(){

    document.querySelectorAll('a.nav-link').forEach(link => {
        link.addEventListener('click', function(e){
            e.preventDefault();
            const destino = document.querySelector(this.getAttribute('href'));
            destino.scrollIntoView({ behavior: "smooth" });
        });
    });

    const navbar = document.querySelector(".navbar");

    window.addEventListener("scroll", function(){
        if(window.scrollY > 80){
            navbar.classList.add("shadow");
        } else {
            navbar.classList.remove("shadow");
        }
    });


    const botones = document.querySelectorAll(".btn-marca");

    botones.forEach(boton => {
        boton.addEventListener("click", function(){
            const producto = this.closest(".card").querySelector("h5").innerText;
            const mensaje = `Hola, estoy interesado en ${producto}. ¿Me puedes dar más información?`;
            const numero = "59176680179"; 
            const url = `https://wa.me/${numero}?text=${encodeURIComponent(mensaje)}`;
            window.open(url, "_blank");
        });
    });

    const formulario = document.querySelector("form");

    formulario.addEventListener("submit", function(e){
        e.preventDefault();

        const nombre = formulario.querySelector("input[type='text']").value.trim();
        const correo = formulario.querySelector("input[type='email']").value.trim();
        const mensaje = formulario.querySelector("textarea").value.trim();

        if(nombre === "" || correo === "" || mensaje === ""){
            mostrarAlerta("Por favor completa todos los campos.", "danger");
            return;
        }

        mostrarAlerta("Mensaje enviado correctamente", "success");
        formulario.reset();
    });

    function mostrarAlerta(texto, tipo){
        const alerta = document.createElement("div");
        alerta.className = `alert alert-${tipo} mt-3`;
        alerta.innerText = texto;

        formulario.appendChild(alerta);

        setTimeout(() => {
            alerta.remove();
        }, 3000);
    }

});