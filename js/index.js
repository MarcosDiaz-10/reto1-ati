const parametros = new URLSearchParams(window.location.search);
const idioma = obtenerIdioma();

document.addEventListener("DOMContentLoaded", iniciar);

function iniciar() {
    cargarScript(`conf/config${idioma}.json`).then(function () {
        cargarConfiguracion();
        mostrarPerfiles(profiles);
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
