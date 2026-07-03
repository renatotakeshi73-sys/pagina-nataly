const momentos = document.querySelectorAll(".momento");

function mostrarMomentos() {

    const trigger = window.innerHeight * 0.85;

    momentos.forEach(momento => {

        const top = momento.getBoundingClientRect().top;

        if (top < trigger) {
            momento.classList.add("mostrar");
        }

    });

}

window.addEventListener("scroll", mostrarMomentos);

mostrarMomentos();