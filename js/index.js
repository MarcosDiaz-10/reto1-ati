const parametros = new URLSearchParams(window.location.search);
const idioma = obtenerIdioma();

document.addEventListener("DOMContentLoaded", iniciar);

function iniciar() {
    cargarScript(`conf/config${idioma}.json`).then(function () {
        cargarConfiguracion();
        configurarBuscador();
        configurarMenu();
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
    document.getElementById("semestre").textContent = config.semester;
    document.getElementById("copyright").textContent = config.copyRight;
}

function mostrarPerfiles(lista) {
    const listado = document.getElementById("listado");
    listado.innerHTML = "";

    lista.forEach(function (perfil) {
        listado.appendChild(crearTarjeta(perfil));
    });
}

function crearTarjeta(perfil) {
    const carpeta = `${perfil.ci}/${perfil.ci}`;

    const tarjeta = document.createElement("li");
    tarjeta.className = "tarjeta";
    tarjeta.innerHTML = `
        <picture>
            <source media="(min-width: 769px)" srcset="${carpeta}Big${perfil.image_ext}">
            <img src="${carpeta}Small${perfil.image_ext}" alt="${perfil.name}">
        </picture>
        <p>${perfil.name}</p>
    `;

    tarjeta.addEventListener("click", function () {
        window.location.href = conIdioma(`profile.html?ci=${perfil.ci}`);
    });

    return tarjeta;
}

function configurarBuscador() {
    const campo = document.getElementById("busqueda");
    const consulta = parametros.get("query") || "";

    campo.value = consulta;
    filtrarPerfiles(consulta);

    campo.addEventListener("input", function () {
        filtrarPerfiles(campo.value);
    });

    document.getElementById("buscador").addEventListener("submit", function (evento) {
        evento.preventDefault();
        filtrarPerfiles(campo.value);
    });
}

function normalizar(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function filtrarPerfiles(consulta) {
    const texto = normalizar(consulta);

    const encontrados = profiles.filter(function (perfil) {
        return normalizar(perfil.name).includes(texto);
    });

    mostrarPerfiles(encontrados);
    mostrarMensaje(encontrados.length === 0 ? consulta : null);
}

function mostrarMensaje(consulta) {
    const mensaje = document.getElementById("mensaje");

    if (consulta === null) {
        mensaje.replaceChildren();
        return;
    }

    const [antes, despues = ""] = config.noResults.split("[query]");
    const resaltado = document.createElement("strong");
    resaltado.textContent = consulta.trim();

    mensaje.replaceChildren(antes, resaltado, despues);
}

function configurarMenu() {
    const boton = document.getElementById("menu");
    const nav = boton.closest("nav");

    boton.addEventListener("click", function () {
        const abierto = nav.classList.toggle("abierto");
        boton.setAttribute("aria-expanded", abierto);
    });
}
