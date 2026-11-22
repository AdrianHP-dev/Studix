const rutasMatematicas = [
    "Sistemas de ecuaciones lineales",
    "Sistema de ecuaciones lineales con dos incógnitas",
    "Graficación",
    "Sistema de ecuaciones lineales por método de eliminación",
    "Sistema de ecuaciones lineales por igualación",
    "Regla de Cramer",
    "Factorización",
    "Factorización por el método de completar el cuadrado",
    "Factorización por la fórmula general",
    "Graficación de parábolas"
];

function obtenerProgreso(){
    try{
        return JSON.parse(localStorage.getItem("studix-matematicas-progreso")) || {};
    }catch(error){
        return {};
    }
}

function modoPruebaActivo(){
    return localStorage.getItem("studix-matematicas-modo-prueba") !== "false";
}

const botonModoPrueba = document.getElementById("modo-prueba-matematicas");
if(botonModoPrueba){
    const actualizarBotonModoPrueba = () => {
        const activo = modoPruebaActivo();
        botonModoPrueba.textContent = activo ? "Desactivar modo de prueba" : "Activar modo de prueba";
        botonModoPrueba.setAttribute("aria-pressed", String(activo));
    };
    actualizarBotonModoPrueba();
    botonModoPrueba.addEventListener("click", () => {
        localStorage.setItem(
            "studix-matematicas-modo-prueba",
            String(!modoPruebaActivo())
        );
        location.reload();
    });
}

function crearRuta(sectionIndex, ruta){
    const progreso = obtenerProgreso();
    const numeroSeccion = sectionIndex + 1;
    const desbloqueada = modoPruebaActivo() || numeroSeccion === 1 || Boolean(progreso[`${numeroSeccion - 1}-10`]);
    const section = document.createElement("section");
    section.className = "contenido-niveles seccion-ruta";
    if(!desbloqueada) section.classList.add("seccion-bloqueada");
    section.id = `seccion-${numeroSeccion}`;

    const completados = Array.from({length: 10}, (_, i) => progreso[`${sectionIndex + 1}-${i + 1}`])
        .filter(Boolean).length;

    const encabezado = document.createElement("div");
    encabezado.className = "encabezado-ruta";
    encabezado.innerHTML = `
        <div>
            <span class="numero-seccion">Sección ${numeroSeccion}${desbloqueada ? "" : " · Bloqueada"}</span>
            <h2>${ruta}</h2>
        </div>
        <span class="progreso-seccion">${desbloqueada ? `${completados}/10 completados` : `Completa la sección ${numeroSeccion - 1}`}</span>
    `;

    const cuadricula = document.createElement("div");
    cuadricula.className = "cuadricula-niveles";
    cuadricula.setAttribute("aria-label", `Niveles de la sección ${sectionIndex + 1}`);
    cuadricula.innerHTML = `
        <svg class="linea-niveles" viewBox="0 0 600 1320" preserveAspectRatio="none" aria-hidden="true">
            <path d="M300 66 C300 110 500 154 500 198 C500 242 300 286 300 330 C300 374 100 418 100 462 C100 506 300 550 300 594 C300 638 500 682 500 726 C500 770 300 814 300 858 C300 902 100 946 100 990 C100 1034 300 1078 300 1122 C300 1166 500 1210 500 1254"></path>
        </svg>
        <div class="nodos-niveles"></div>
    `;

    const nodos = cuadricula.querySelector(".nodos-niveles");
    for(let nivel = 1; nivel <= 10; nivel++){
        const enlace = document.createElement("a");
        enlace.href = `seccion-${sectionIndex + 1}/nivel-${nivel}.html`;
        enlace.className = "boton-nivel";
        const nivelDesbloqueado = modoPruebaActivo() || (desbloqueada && (nivel === 1 || Boolean(progreso[`${numeroSeccion}-${nivel - 1}`])));
        if(!nivelDesbloqueado){
            enlace.classList.add("bloqueado");
            enlace.setAttribute("aria-disabled", "true");
            enlace.tabIndex = -1;
        }
        if(nivel === 10) enlace.classList.add("examen");
        if(progreso[`${sectionIndex + 1}-${nivel}`]) enlace.classList.add("completado");
        enlace.setAttribute("aria-label", `Sección ${sectionIndex + 1}, nivel ${nivel}: ${ruta}`);
        enlace.textContent = nivel;
        if(!nivelDesbloqueado){
            enlace.addEventListener("click", event => event.preventDefault());
        }
        nodos.appendChild(enlace);
    }

    section.appendChild(encabezado);
    section.appendChild(cuadricula);

    if(sectionIndex < rutasMatematicas.length - 1){
        const siguiente = document.createElement("div");
        siguiente.className = "etiqueta-siguiente-seccion";
        siguiente.innerHTML = `<strong>Al finalizar esta sección continúa:</strong>Sección ${sectionIndex + 2} · ${rutasMatematicas[sectionIndex + 1]}`;
        section.appendChild(siguiente);
    }else{
        const final = document.createElement("div");
        final.className = "etiqueta-siguiente-seccion";
        final.innerHTML = "<strong>Última sección</strong>Al terminarla habrás recorrido toda la ruta de Matemáticas.";
        section.appendChild(final);
    }

    return section;
}

const contenedor = document.getElementById("rutas-matematicas");
contenedor.className = "rutas-matematicas";
rutasMatematicas.forEach((ruta, index) => contenedor.appendChild(crearRuta(index, ruta)));
