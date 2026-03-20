/*FUNCIONALIDAD PARA MODO OSCURO*/

const temaBtn = document.getElementById("temaBtn");

// Cargar preferencia guardada
if (localStorage.getItem("tema") === "oscuro") {
    document.body.classList.add("oscuro");
    temaBtn.textContent = "MODO CLARO ☀️";
}

temaBtn.addEventListener("click", () => {
    document.body.classList.toggle("oscuro");

    if (document.body.classList.contains("oscuro")) {
        localStorage.setItem("tema", "oscuro");
        temaBtn.textContent = " MODO CLARO ☀️";
    } else {
        localStorage.setItem("tema", "claro");
        temaBtn.textContent = "MODO OSCURO 🌙";
    }
});


/*FUNCIONALIDAD PARA DESCUBRIR TARJETA*/
const botonDato = document.getElementById("datoBtn");  // selecciono los datos de mi html
const textoDato = document.getElementById("datoTexto"); // selecciono el parrafo donde se mostrara el texto

const datosCafe = [                                     // creo un array de los datos a mostrar
    "Brasil es el mayor productor de café del mundo.",
    "El café se descubrió en Etiopía según la leyenda.",
    "Vietnam es el segundo mayor productor de café.",
    "El café es una de las bebidas más consumidas del planeta.",
    "Los granos de café en realidad son semillas.",
    "Hay dos tipos principales: arábica y robusta."   // cada linea es una array
];

let indice = 0; // declaro la variable en 0

botonDato.addEventListener("click", () => {           // al hacer click ejecuta la funcion
    textoDato.textContent = datosCafe[indice];   // igualo datos cafe que es array y lo empiezo en 0
    indice++;                                  // va sumando 
    if (indice >= datosCafe.length) {           // si el indice llega a 0 al recorre el array indice que empiece de nuevo desde 0
        indice = 0;
    }
});