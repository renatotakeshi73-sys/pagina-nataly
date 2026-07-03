const overlay = document.getElementById("overlay");
const titulo = document.getElementById("tituloCarta");
const contenido = document.getElementById("contenidoCarta");

function abrirCarta(numero){

    overlay.style.display = "flex";

    if(numero == 1){

        titulo.innerHTML = "💌 Carta 1";

        contenido.innerHTML = `
Para mi amor,

Quiero que sepas que cada día que pasa, mi amor por ti crece mas y mas. Eres la persona que ilumina mi vida y me hace sentir bien,
 cada momento contigo es un regalo que atesoro profundamente. Tu sonrisa es mi alegría y tu felicidad es mi prioridad.

Con mucho amor...
`;

    }

    else if(numero == 2){

        titulo.innerHTML = "💜 Carta 2";

        contenido.innerHTML = `
:3

Lo que siento por ti es algo que no se puede describir con palabras, pero quiero que sepas que eres la persona más importante en mi vida.
desde que te conocí, mi mundo se ha llenado de colores y alegría. Eres mi confidente, mi apoyo y mi amor eterno


`;
    }
    else{

        titulo.innerHTML = "❤️ Carta 3";

        contenido.innerHTML = `
-///-

No quisiera dejar pasar la oportunidad de decirte lo musho que te amo y lo agradecido que estoy por tenerte en mi vida.
no se que haria sin ti, eres mi todo y cada dia que pasa me doy cuenta de lo afortunado que soy de tener a alguien tan especial como tu a mi lado.

Te amo mushisimo mi prinshesha hermosha.
`;

    }

}

function cerrarCarta(){

    overlay.style.display = "none";

}