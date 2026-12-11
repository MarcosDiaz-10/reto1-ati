document.addEventListener("DOMContentLoaded", iniciar);

function iniciar() {
    cargarConfiguracion();
    mostrarPerfiles(profiles);
}

function cargarConfiguracion() {
    const [inicio, centro, fin] = config.site;

    document.getElementById("logo").innerHTML = `${inicio}<small>${centro}</small>${fin}`;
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
        window.location.href = `profile.html?ci=${perfil.ci}`;
    });

    return tarjeta;
}
