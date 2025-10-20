const botonBuscar = document.getElementById("botonBuscar");
const inputID = document.getElementById("inputID");
const nombrePersonaje = document.getElementById("nombrePersonaje");
const titulo = document.getElementById("titulo");
const rol = document.getElementById("rol");
const tipo = document.getElementById("tipo");
const descripcion = document.getElementById("descripcion");
const imagenPersonaje = document.getElementById("imagenPersonaje");
const mensajeError = document.getElementById("mensajeError");

const habilidadesContainer = document.createElement("div");
habilidadesContainer.id = "habilidades";
imagenPersonaje.parentNode.insertBefore(habilidadesContainer, mensajeError);


const API_URL = "https://ddragon.leagueoflegends.com/cdn/13.6.1/data/en_US/champion.json";

function mapRol(tags) {
    if (tags.includes("Fighter") || tags.includes("Tank")) return "Top";
    if (tags.includes("Assassin") || tags.includes("Mage")) return "Mid";
    if (tags.includes("Marksman")) return "ADC";
    if (tags.includes("Support")) return "Support";
    return "Desconocido";
}

async function buscarPersonaje() {
    mensajeError.innerText = "";
    nombrePersonaje.innerText = "";
    titulo.innerText = "";
    rol.innerText = "";
    tipo.innerText = "";
    descripcion.innerText = "";
    imagenPersonaje.classList.add("oculto");
    habilidadesContainer.innerHTML = "";

    let nombreBuscado = inputID.value.trim();
    if (!nombreBuscado) {
        mensajeError.innerText = "Por favor, introduce un nombre de campeón.";
        return;
    }

    try {
        const respuesta = await fetch(API_URL);
        if (!respuesta.ok) throw new Error("No se pudo conectar con la API de LoL.");
        const data = await respuesta.json();

        const campeones = Object.values(data.data);
        const campeon = campeones.find(c => c.name.toLowerCase() === nombreBuscado.toLowerCase());

        if (!campeon) {
            throw new Error(`El campeón "${nombreBuscado}" no fue encontrado.`);
        }

        nombrePersonaje.innerText = campeon.name;
        titulo.innerText = campeon.title;
        rol.innerText = mapRol(campeon.tags);
        tipo.innerText = campeon.tags.join(", ");
        descripcion.innerText = campeon.blurb;
        imagenPersonaje.src = `https://ddragon.leagueoflegends.com/cdn/13.6.1/img/champion/${campeon.id}.png`;
        imagenPersonaje.alt = `Imagen de ${campeon.name}`;
        imagenPersonaje.classList.remove("oculto");

        const campeonDetalleUrl = `https://ddragon.leagueoflegends.com/cdn/13.6.1/data/en_US/champion/${campeon.id}.json`;
        const detalleResp = await fetch(campeonDetalleUrl);
        const detalleData = await detalleResp.json();
        const campeonDet = detalleData.data[campeon.id];

        habilidadesContainer.innerHTML = "";

        campeonDet.spells.forEach((spell, index) => {
            const div = document.createElement("div");
            div.classList.add("habilidad");

            const img = document.createElement("img");
            img.src = `https://ddragon.leagueoflegends.com/cdn/13.6.1/img/spell/${spell.image.full}`;
            img.alt = spell.name;
            img.title = `${spell.name}: ${spell.description}`;

            const label = document.createElement("p");
            label.innerText = ["Q", "W", "E", "R"][index];

            div.appendChild(img);
            div.appendChild(label);
            habilidadesContainer.appendChild(div);
        });

    } catch (error) {
        mensajeError.innerText = `⚠️ ${error.message}`;
    }
}

botonBuscar.addEventListener("click", e => {
    e.preventDefault();
    buscarPersonaje();
});

inputID.addEventListener("keyup", function(event) {
    if (event.key === "Enter") {
        buscarPersonaje();
    }
});
