document.addEventListener("DOMContentLoaded", iniciar);

function iniciar() {
    cargarConfiguracion();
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
