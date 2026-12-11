const parametros = new URLSearchParams(window.location.search);
const cedula = parametros.get("ci");
const idioma = obtenerIdioma();

document.addEventListener("DOMContentLoaded", iniciar);

function iniciar() {
    if (!cedula) {
        window.location.href = conIdioma("index.html");
        return;
    }

    cargarScript(`conf/config${idioma}.json`)
        .then(function () {
            cargarConfiguracion();
            configurarBuscador();
            configurarMenu();
            return cargarScript(`${cedula}/profile.json`);
        })
        .then(mostrarPerfil)
        .catch(function () {
            window.location.href = conIdioma("index.html");
        });
}

function obtenerIdioma() {
    const lang = (parametros.get("lang") || "ES").toUpperCase();
    return ["ES", "EN", "PT"].includes(lang) ? lang : "ES";
}

function conIdioma(url) {
    if (!parametros.has("lang")) {
        return url;
    }
    const separador = url.includes("?") ? "&" : "?";
    return `${url}${separador}lang=${idioma}`;
}

function cargarScript(ruta) {
    return new Promise(function (resolver, rechazar) {
        const script = document.createElement("script");
        script.src = ruta;
        script.onload = resolver;
        script.onerror = rechazar;
        document.head.appendChild(script);
    });
}

function cargarConfiguracion() {
    const [inicio, centro, fin] = config.site;

    document.documentElement.lang = idioma.toLowerCase();
    document.getElementById("logo").innerHTML = `${inicio}<small>${centro}</small>${fin}`;
    document.getElementById("logo").href = conIdioma("index.html");
    document.getElementById("busqueda").placeholder = `${config.name}...`;
    document.getElementById("btnBuscar").textContent = config.search;
    document.getElementById("usuario").title = config.profile;
    document.getElementById("usuarioTexto").textContent = config.profile;
    document.getElementById("copyright").textContent = config.copyRight;
}

function configurarBuscador() {
    document.getElementById("buscador").addEventListener("submit", function (evento) {
        evento.preventDefault();
        const consulta = document.getElementById("busqueda").value.trim();
        window.location.href = conIdioma(`index.html?query=${encodeURIComponent(consulta)}`);
    });
}

function comoLista(valor) {
    return Array.isArray(valor) ? valor : [valor];
}

function elegirTexto(textos, valores) {
    if (!Array.isArray(textos)) {
        return textos;
    }
    return valores.length > 1 ? textos[1] : textos[0];
}

function mostrarCampo(id, textos, valor) {
    const valores = comoLista(valor);
    document.getElementById(`${id}Texto`).textContent = `${elegirTexto(textos, valores)}:`;
    document.getElementById(id).textContent = valores.join(", ");
}

function mostrarPerfil() {
    const carpeta = `${profile.ci}/${profile.ci}`;

    document.title = profile.name;
    document.getElementById("fotoGrande").srcset = `${carpeta}Big${profile.image_ext}`;
    document.getElementById("foto").src = `${carpeta}Small${profile.image_ext}`;
    document.getElementById("foto").alt = profile.name;
    document.getElementById("nombre").textContent = profile.name;
    document.getElementById("descripcion").textContent = profile.description;

    mostrarCampo("color", config.color, profile.color);
    mostrarCampo("libro", config.book, profile.book);
    mostrarCampo("musica", config.music, profile.music);
    mostrarCampo("videojuego", config.video_game, profile.video_game);
    mostrarCampo("lenguajes", config.language, profile.language);

    mostrarContacto();
}

function mostrarContacto() {
    const [antes, despues = ""] = config.email.split("[email]");

    const enlace = document.createElement("a");
    enlace.id = "correo";
    enlace.href = `mailto:${profile.email}`;
    enlace.textContent = profile.email;

    document.getElementById("contacto").replaceChildren(antes, enlace, despues);
}

function configurarMenu() {
    const boton = document.getElementById("menu");
    const nav = boton.closest("nav");

    boton.addEventListener("click", function () {
        const abierto = nav.classList.toggle("abierto");
        boton.setAttribute("aria-expanded", abierto);
    });
}
