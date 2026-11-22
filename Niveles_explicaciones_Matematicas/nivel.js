const section = Number(document.body.dataset.section);
const level = Number(document.body.dataset.level);
const modoPrueba = localStorage.getItem("studix-matematicas-modo-prueba") !== "false";

if(!window.StudixRecompensas){
    const scriptRecompensas = document.createElement("script");
    scriptRecompensas.src = "../../Estilos/studix-recompensas.js";
    document.head.appendChild(scriptRecompensas);
}

function esperarRecompensas(){
    return new Promise(resolve => {
        if(window.StudixRecompensas){
            resolve(window.StudixRecompensas);
            return;
        }
        let intentos = 0;
        const intervalo = setInterval(() => {
            intentos++;
            if(window.StudixRecompensas){
                clearInterval(intervalo);
                resolve(window.StudixRecompensas);
            }else if(intentos >= 50){
                clearInterval(intervalo);
                resolve(null);
            }
        }, 20);
    });
}

if(!modoPrueba && section > 1){
    let progresoNivel = {};
    try{
        progresoNivel = JSON.parse(localStorage.getItem("studix-matematicas-progreso")) || {};
    }catch(error){}
    if(!progresoNivel[`${section - 1}-10`]){
        window.location.replace("../niveles_matematicas.html");
    }
}

if(!modoPrueba && level > 1){
    let progresoNivelActual = {};
    try{
        progresoNivelActual = JSON.parse(localStorage.getItem("studix-matematicas-progreso")) || {};
    }catch(error){}
    if(!progresoNivelActual[`${section}-${level - 1}`]){
        window.location.replace("../niveles_matematicas.html");
    }
}

const titles = [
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

const explanations = [
    {
        intro: "Un sistema de ecuaciones lineales reúne dos o más ecuaciones que deben cumplirse al mismo tiempo.",
        detalle: "Cada ecuación representa una condición. La solución del sistema es el conjunto de valores que satisface todas las ecuaciones simultáneamente. En dos variables puede haber una solución única, ninguna solución (rectas paralelas) o infinitas soluciones (rectas coincidentes).",
        pasos: ["Escribe todas las ecuaciones con las variables alineadas.", "Elige sustitución o eliminación según los coeficientes.", "Despeja una variable y sustitúyela en la otra ecuación.", "Calcula la segunda variable y comprueba ambas ecuaciones."],
        ejemplo: "Ejemplo completo: x + y = 5 y x - y = 1. Al sumar se cancelan las y: 2x = 6, entonces x = 3. Sustituyendo en x + y = 5 queda 3 + y = 5 y se obtiene y = 2. La solución es (3, 2), y al sustituirla en las dos ecuaciones ambas igualdades se cumplen."
    },
    {
        intro: "Un sistema con dos incógnitas tiene variables como x y y y se resuelve buscando el par ordenado que satisface ambas ecuaciones.",
        detalle: "El par ordenado (x, y) describe los valores simultáneos de las incógnitas. Antes de resolver conviene escribir cada ecuación en el mismo formato, cuidar los signos y elegir el método que produzca menos operaciones.",
        pasos: ["Ordena los términos como Ax + By = C.", "Multiplica una ecuación si necesitas igualar coeficientes.", "Elimina o sustituye una incógnita.", "Expresa la respuesta como (x, y) y verifica el resultado."],
        ejemplo: "Ejemplo completo: 2x + y = 7 y x - y = 2. Al sumar directamente se elimina y: 3x = 9, por lo que x = 3. Sustituyendo x = 3 en x - y = 2 queda y = 1. La solución es (3, 1)."
    },
    {
        intro: "Graficar un sistema lineal significa representar cada ecuación como una recta en el plano cartesiano.",
        detalle: "La forma y = mx + b facilita la interpretación: m indica la pendiente y b la intersección con el eje y. Dos rectas pueden cruzarse una vez, mantenerse paralelas o coincidir por completo.",
        pasos: ["Despeja y en cada ecuación.", "Localiza el valor b en el eje vertical.", "Usa la pendiente m para obtener otro punto.", "Traza ambas rectas y observa su intersección."],
        ejemplo: "Ejemplo completo: y = x + 1 tiene pendiente 1 y pasa por (0, 1); y = -x + 3 tiene pendiente -1 y pasa por (0, 3). Ambas rectas coinciden en (1, 2), por lo que esa es la solución del sistema."
    },
    {
        intro: "La eliminación consiste en sumar o restar ecuaciones preparadas para cancelar una incógnita.",
        detalle: "Este método funciona porque sumar dos ecuaciones válidas conserva la misma solución del sistema. Cuando los coeficientes no son opuestos ni iguales, se multiplican las ecuaciones por constantes para crear coeficientes adecuados.",
        pasos: ["Alinea las variables y los términos independientes.", "Elige qué incógnita eliminar.", "Multiplica una o ambas ecuaciones si es necesario.", "Suma o resta, despeja la incógnita restante y sustituye."],
        ejemplo: "Ejemplo completo: 2x + y = 8 y 2x - y = 4. Si sumamos las ecuaciones obtenemos 4x = 12 y x = 3. Sustituimos x = 3 en 2x + y = 8: 6 + y = 8, por lo que y = 2."
    },
    {
        intro: "El método de igualación despeja la misma incógnita en ambas ecuaciones y después iguala las expresiones obtenidas.",
        detalle: "Al despejar x o y en las dos ecuaciones obtenemos dos expresiones equivalentes a esa misma incógnita. Igualarlas crea una ecuación con una sola variable y permite hallar el par solución.",
        pasos: ["Elige qué incógnita despejar en las dos ecuaciones.", "Despeja esa misma variable sin omitir operaciones ni signos.", "Iguala las dos expresiones obtenidas.", "Resuelve la ecuación de una incógnita y sustituye el resultado."],
        ejemplo: "Ejemplo completo: x + y = 7 y x - y = 3. Despejamos x en ambas: x = 7 - y y x = 3 + y. Igualamos: 7 - y = 3 + y. Entonces 4 = 2y y y = 2; sustituyendo, x = 5. La solución es (5, 2)."
    },
    {
        intro: "La regla de Cramer usa determinantes para resolver sistemas cuadrados de dos ecuaciones.",
        detalle: "Solo se aplica cuando el determinante principal Δ no es cero; si Δ = 0, el sistema puede no tener solución única. Para dos variables se forman Δ, Δx y Δy con una matriz de coeficientes.",
        pasos: ["Escribe el sistema como ax + by = e y cx + dy = f.", "Calcula Δ = ad - bc.", "Calcula Δx reemplazando la columna de x por los términos independientes.", "Calcula Δy de manera similar y aplica x = Δx/Δ y y = Δy/Δ."],
        ejemplo: "Ejemplo completo: 2x + y = 7 y x - y = 2. Δ = (2)(-1) - (1)(1) = -3. Δx = (7)(-1) - (1)(2) = -9 y Δy = (2)(2) - (7)(1) = -3. Por tanto x = 3 y y = 1."
    },
    {
        intro: "Factorizar es escribir una expresión como multiplicación de factores más simples.",
        detalle: "Factorizar transforma una suma o resta en un producto. Buscar primero un factor común evita errores y permite trabajar con expresiones más pequeñas.",
        pasos: ["Extrae el máximo factor común si existe.", "Para x² + bx + c busca dos números cuyo producto sea c.", "Asegura que esos números también sumen b.", "Escribe el producto de binomios y verifica multiplicando."],
        ejemplo: "Ejemplo completo: x² + 5x + 6. Los números 2 y 3 tienen producto 6 y suma 5. Por eso x² + 5x + 6 = (x + 2)(x + 3). Al distribuir se recupera la expresión original."
    },
    {
        intro: "Completar el cuadrado transforma ax² + bx + c en una forma con un binomio al cuadrado.",
        detalle: "La técnica crea un trinomio cuadrado perfecto agregando la misma cantidad a ambos miembros de la ecuación. Es útil para hallar vértices y resolver ecuaciones cuadráticas.",
        pasos: ["Divide toda la ecuación si el coeficiente de x² no es 1.", "Aísla el término independiente.", "Calcula (b/2)² y súmalo a ambos lados.", "Factoriza como (x + b/2)² y despeja x si se pide."],
        ejemplo: "Ejemplo completo: x² + 6x + 5 = 0. Movemos 5: x² + 6x = -5. Como (6/2)² = 9, sumamos 9: (x + 3)² = 4. Entonces x + 3 = ±2 y las soluciones son x = -1 y x = -5."
    },
    {
        intro: "La fórmula general obtiene las raíces de ax² + bx + c = 0.",
        detalle: "El discriminante D = b² - 4ac anticipa el tipo de raíces: si D > 0 hay dos soluciones reales distintas, si D = 0 hay una solución real repetida y si D < 0 no hay soluciones reales.",
        pasos: ["Identifica correctamente a, b y c con sus signos.", "Calcula D = b² - 4ac.", "Aplica x = (-b ± √D)/(2a).", "Simplifica las fracciones y verifica sustituyendo."],
        ejemplo: "Ejemplo completo: x² - 5x + 6 = 0. Tenemos a = 1, b = -5 y c = 6, así D = 25 - 24 = 1. Entonces x = (5 ± 1)/2, lo que produce x = 3 y x = 2."
    },
    {
        intro: "La gráfica de una parábola representa y = ax² + bx + c.",
        detalle: "Si a > 0, la parábola abre hacia arriba y el vértice es mínimo; si a < 0, abre hacia abajo y el vértice es máximo. La ecuación del eje de simetría pasa por la coordenada h del vértice.",
        pasos: ["Identifica el signo de a para conocer la apertura.", "Calcula h = -b/(2a).", "Obtén k sustituyendo h en y = ax² + bx + c.", "Marca vértice, eje de simetría y cortes con los ejes."],
        ejemplo: "Ejemplo completo: y = x² - 4x + 3. Aquí h = -(-4)/(2) = 2. Al sustituir, k = 4 - 8 + 3 = -1. El vértice es (2, -1), abre hacia arriba y corta el eje x en x = 1 y x = 3."
    }
];

function barajar(valores){
    return [...valores].sort(() => Math.random() - 0.5);
}

function opciones(correcta, incorrectas){
    const valores = [{valor: String(correcta), etiqueta: String(correcta)}];
    incorrectas.forEach(valor => valores.push({valor: String(valor), etiqueta: String(valor)}));
    return valores.filter((item, index, arr) => arr.findIndex(v => v.valor === item.valor) === index);
}

function crearEjercicio(section, level, index, dificultad){
    const seed = level * 10 + index * 3 + section;
    let pregunta, correcta, incorrectas, resolucion;

    if(section <= 5){
        const x = 1 + ((seed + index) % 5);
        const y = 2 + ((seed * 2 + index) % 6);
        const a = 1 + (seed % 3);
        const b = 1 + ((seed + 1) % 3);
        correcta = `(${x}, ${y})`;
        pregunta = section === 3 || section === 4
            ? `Usa eliminación y resuelve el sistema: ${a}x + y = ${a*x + y}; ${a+1}x - y = ${(a+1)*x - y}.`
            : section === 2
                ? `Las rectas se cruzan en la solución del sistema: x + y = ${x+y}; x - y = ${x-y}.`
                : section === 5
                    ? `Por igualación, despeja x en ambas ecuaciones y resuelve: x + y = ${x+y}; x - y = ${x-y}.`
                : `Resuelve el sistema: x + y = ${x+y}; x - y = ${x-y}.`;
        const decoyX = x === 1 ? 2 : x - 1;
        const decoyY = y === 1 ? 2 : y - 1;
        incorrectas = [`(${decoyX}, ${y})`, `(${x}, ${decoyY})`, `(${decoyX}, ${decoyY})`];
        resolucion = `Para resolverlo se suman o sustituyen las ecuaciones. Aquí la solución correcta es (${x}, ${y}); al sustituir ambos valores se verifica que cumplen las dos ecuaciones.`;
    }else if(section === 6){
        const x = 1 + ((seed + index) % 5);
        const y = 2 + ((seed + index) % 6);
        correcta = `(${x}, ${y})`;
        pregunta = `Por regla de Cramer, resuelve: 2x + y = ${2*x+y}; x - y = ${x-y}.`;
        const dx = x === 1 ? 2 : x - 1;
        const dy = y === 1 ? 2 : y - 1;
        incorrectas = [`(${dx}, ${y})`, `(${x}, ${dy})`, `(${dx}, ${dy})`];
        resolucion = `Forma la matriz de coeficientes y calcula Δ = ad - bc. Luego calcula Δx reemplazando la columna de x y Δy reemplazando la de y. Con esto se obtiene x = ${x} y y = ${y}.`;
    }else if(section === 7){
        const m = 1 + ((seed + index) % 4);
        const n = 2 + ((seed + index) % 5);
        correcta = `(x + ${m})(x + ${n})`;
        pregunta = `Factoriza x² + ${m+n}x + ${m*n}.`;
        incorrectas = [`(x - ${m})(x - ${n})`, `(x + ${m})(x - ${n})`, `(x - ${m})(x + ${n})`];
        resolucion = `Busca dos números cuyo producto sea ${m*n} y cuya suma sea ${m+n}. Esos números son ${m} y ${n}; por eso la factorización correcta es (x + ${m})(x + ${n}).`;
    }else if(section === 8){
        const h = 1 + ((seed + index) % 4);
        correcta = `(x + ${h})²`;
        const valor = h*h;
        pregunta = `Completa el cuadrado de x² + ${2*h}x + ${valor}.`;
        incorrectas = [`(x - ${h})²`, `(x + ${h + 1})²`, `(x - ${h + 1})²`];
        resolucion = `Divide el término lineal entre 2 y elévalo al cuadrado. La mitad de ${2*h} es ${h}, así que (b/2)² = ${h*h}. Por eso el trinomio completo es (x + ${h})².`;
    }else if(section === 9){
        const b = 3 + ((seed + index) % 5);
        const c = 1 + ((seed + index) % 3);
        const discriminante = b*b - 4*c;
        correcta = String(discriminante);
        pregunta = `Para ax² + bx + c con b = ${b}, a = 1 y c = ${c}, calcula el discriminante b² - 4ac.`;
        incorrectas = [String(discriminante + 1), String(discriminante - 1), String(discriminante + 2)];
        resolucion = `Identifica b = ${b}, a = 1 y c = ${c}. Sustituye en D = b² - 4ac: D = ${b}² - 4(1)(${c}) = ${b*b} - ${4*c} = ${discriminante}.`;
    }else{
        const h = 1 + ((seed + index) % 5);
        const k = -2 + ((seed + index) % 5);
        correcta = `(${h}, ${k})`;
        pregunta = `El vértice de y = (x - ${h})² ${k >= 0 ? "+" : ""}${k} es:`;
        const dh = h === 1 ? 2 : h - 1;
        const dk = k === 0 ? 1 : k - 1;
        incorrectas = [`(${dh}, ${k})`, `(${h}, ${dk})`, `(${dh}, ${dk})`];
        resolucion = `En y = (x - h)² + k, el vértice es (h, k). De la forma y = (x - ${h})² ${k >= 0 ? "+" : ""}${k} se obtiene directamente el vértice (${h}, ${k}).`;
    }

    return {pregunta, correcta, opciones: barajar(opciones(correcta, incorrectas)), dificultad, resolucion};
}

function guardarProgreso(completado = true){
    let progreso = {};
    try{
        progreso = JSON.parse(localStorage.getItem("studix-matematicas-progreso")) || {};
    }catch(error){}
    progreso[`${section}-${level}`] = completado;
    localStorage.setItem("studix-matematicas-progreso", JSON.stringify(progreso));
}

function renderExplicacion(){
    const data = explanations[section - 1];
    document.querySelector(".contenido-nivel").innerHTML = `
        <div class="barra-nivel">
            <a href="../niveles_matematicas.html">← Volver a la ruta</a>
            <span class="numero-seccion">Sección ${section} · Nivel ${level}</span>
        </div>
        <p class="etiqueta-seccion">NIVEL 1 · EXPLICACIÓN</p>
        <h1>${titles[section - 1]}</h1>
        <div class="explicacion-nivel">
            <p>${data.intro}</p>
            <p>${data.detalle}</p>
            <h3>Pasos para resolverlo</h3>
            <ol class="lista-pasos">${data.pasos.map(paso => `<li>${paso}</li>`).join("")}</ol>
        </div>
        <div class="explicacion-nivel">
            <h3>Ejemplo resuelto</h3>
            <p>${data.ejemplo}</p>
        </div>
        <button class="boton-accion" id="completar-explicacion" type="button">Marcar explicación como estudiada</button>
        <div id="estado-explicacion" class="resultado-nivel" hidden></div>
    `;
    document.getElementById("completar-explicacion").addEventListener("click", () => {
        guardarProgreso(true);
        const estado = document.getElementById("estado-explicacion");
        estado.hidden = false;
        estado.innerHTML = `¡Explicación completada! Ya puedes continuar con el siguiente nivel.
            <a class="boton-accion boton-volver-ruta" href="../niveles_matematicas.html">Volver al camino de niveles</a>`;
    });
}

function renderEjercicios(){
    const cantidades = [0, 0, 3, 3, 4, 4, 4, 4, 5, 5];
    const cantidad = cantidades[level];
    const contenedor = document.querySelector(".contenido-nivel");
    contenedor.innerHTML = `
        <div class="barra-nivel">
            <a href="../niveles_matematicas.html">← Volver a la ruta</a>
            <span class="numero-seccion">Sección ${section} · Nivel ${level}</span>
        </div>
        <p class="etiqueta-seccion">PRÁCTICA · ${cantidad} EJERCICIOS</p>
        <h1>${titles[section - 1]}</h1>
        <div id="ejercicios"></div>
        <button class="boton-accion" id="completar-ejercicios" type="button">Completar nivel</button>
        <div id="resultado-ejercicios" class="resultado-nivel" hidden></div>
    `;

    const contenedorEjercicios = document.getElementById("ejercicios");
    let correctos = 0;
    const respuestas = [];

    for(let i = 0; i < cantidad; i++){
        const ejercicio = crearEjercicio(section, level, i, level <= 3 ? "Fácil" : level <= 6 ? "Intermedio" : "Difícil");
        const panel = document.createElement("article");
        panel.className = "panel-ejercicio";
        panel.dataset.indice = String(i);
        panel.innerHTML = `<h3>Ejercicio ${i + 1} · ${ejercicio.dificultad}</h3><p>${ejercicio.pregunta}</p><div class="opciones-ejercicio"></div>`;
        const opcionesContenedor = panel.querySelector(".opciones-ejercicio");
        ejercicio.opciones.forEach(opcion => {
            const boton = document.createElement("button");
            boton.type = "button";
            boton.className = "opcion-ejercicio";
            boton.textContent = opcion.etiqueta;
            boton.addEventListener("click", () => {
                if(panel.dataset.respondido) return;
                panel.dataset.respondido = "true";
                if(opcion.valor === ejercicio.correcta){
                    boton.classList.add("correcta");
                    correctos++;
                    respuestas[i] = true;
                }else{
                    boton.classList.add("incorrecta");
                    [...opcionesContenedor.children].find(child => child.textContent === ejercicio.correcta)?.classList.add("correcta");
                    respuestas[i] = false;
                }
                panel.dataset.ejercicio = ejercicio.pregunta;
                panel.dataset.respuestaCorrecta = ejercicio.correcta;
                panel.dataset.resolucion = ejercicio.resolucion;
            });
            opcionesContenedor.appendChild(boton);
        });
        contenedorEjercicios.appendChild(panel);
    }

    document.getElementById("completar-ejercicios").addEventListener("click", async () => {
        const resultado = document.getElementById("resultado-ejercicios");
        const respondidos = document.querySelectorAll(".panel-ejercicio[data-respondido='true']").length;
        if(respondidos < cantidad){
            resultado.hidden = false;
            resultado.className = "resultado-nivel aviso-completado";
            resultado.textContent = `Aviso: debes completar todas las preguntas. Has respondido ${respondidos} de ${cantidad}.`;
            return;
        }
        resultado.hidden = false;
        resultado.className = "resultado-nivel";
        const errores = [...document.querySelectorAll(".panel-ejercicio")]
            .filter(panel => panel.dataset.respondido === "true" && respuestas[Number(panel.dataset.indice)] === false);
        let revision = "";
        if(errores.length){
            revision = `<div class="revision-errores"><h3>Preguntas que debes repasar</h3>${errores.map(panel => `
                <article class="error-ejercicio">
                    <strong>Ejercicio ${Number(panel.dataset.indice) + 1}</strong>
                    <p>${panel.dataset.ejercicio}</p>
                    <p><strong>Respuesta correcta:</strong> ${panel.dataset.respuestaCorrecta}</p>
                    <p><strong>Cómo resolverlo:</strong> ${panel.dataset.resolucion}</p>
                </article>`).join("")}</div>`;
        }
        const recompensas = await esperarRecompensas();
        const recompensa = recompensas ? recompensas.registrarActividad("nivel", section, level, correctos, cantidad) : null;
        const premio = recompensa && recompensa.sinAciertos
            ? `<p class="premio-nivel">No obtuviste respuestas correctas. No recibirás monedas ni se activará la racha.</p>`
            : recompensa && !recompensa.repetida
            ? `<p class="premio-nivel">Ganaste ${recompensa.nuevasMonedas} monedas. Racha actual: ${recompensa.diasRacha} días.</p>`
            : `<p class="premio-nivel">Este nivel ya fue completado antes; no se repiten las monedas.</p>`;
        resultado.innerHTML = `<strong>Total: ${correctos} de ${cantidad} respuestas correctas.</strong>${revision}${premio}
            <a class="boton-accion boton-volver-ruta" href="../niveles_matematicas.html">Volver al camino de niveles</a>`;
        guardarProgreso(true);
    });
}

function renderExamen(){
    let segundos = 20 * 60;
    let tiempoAgotado = false;
    let examenActivo = true;
    const impedirSalidaExamen = event => {
        event.preventDefault();
        event.returnValue = "";
    };
    window.addEventListener("beforeunload", impedirSalidaExamen);
    history.pushState({examen: true}, "");
    const impedirRetroceso = () => {
        if(examenActivo) history.pushState({examen: true}, "");
    };
    window.addEventListener("popstate", impedirRetroceso);
    const contenedor = document.querySelector(".contenido-nivel");
    contenedor.innerHTML = `
        <div class="barra-nivel">
            <span class="aviso-examen">Examen en progreso · No puedes salir</span>
            <span id="temporizador" class="temporizador">20:00</span>
        </div>
        <p class="etiqueta-seccion">EXAMEN FINAL · SECCIÓN ${section}</p>
        <h1>${titles[section - 1]}</h1>
        <p>Responde 10 ejercicios: 2 fáciles, 3 intermedios y 5 difíciles.</p>
        <form id="examen-form">
            <div id="preguntas-examen"></div>
            <button class="boton-accion" type="submit">Terminar examen</button>
        </form>
        <div id="resultado-examen" class="resultado-examen" hidden></div>
    `;
    document.getElementById("examen-form").noValidate = true;

    const dificultades = ["Fácil","Fácil","Intermedio","Intermedio","Intermedio","Difícil","Difícil","Difícil","Difícil","Difícil"];
    const preguntas = document.getElementById("preguntas-examen");

    dificultades.forEach((dificultad, index) => {
        const ejercicio = crearEjercicio(section, 10 + index, index, dificultad);
        const panel = document.createElement("section");
        panel.className = "pregunta-examen";
        panel.innerHTML = `<h3>${index + 1}. ${ejercicio.pregunta}</h3><span class="numero-seccion">${dificultad}</span><div class="opciones-examen"></div>`;
        const opcionesContenedor = panel.querySelector(".opciones-examen");
        ejercicio.opciones.forEach(opcion => {
            const label = document.createElement("label");
            label.className = "opcion-examen";
            label.innerHTML = `<input type="radio" name="pregunta-${index}" value="${opcion.valor}" required> ${opcion.etiqueta}`;
            opcionesContenedor.appendChild(label);
        });
        panel.dataset.correcta = ejercicio.correcta;
        panel.dataset.resolucion = ejercicio.resolucion;
        panel.dataset.pregunta = ejercicio.pregunta;
        preguntas.appendChild(panel);
    });

    const temporizador = document.getElementById("temporizador");
    const intervalo = setInterval(() => {
        segundos--;
        const minutos = Math.floor(segundos / 60);
        const restante = segundos % 60;
        temporizador.textContent = `${minutos}:${String(restante).padStart(2, "0")}`;
        if(segundos <= 0){
            clearInterval(intervalo);
            tiempoAgotado = true;
            document.getElementById("examen-form").requestSubmit();
        }
    }, 1000);

    document.getElementById("examen-form").addEventListener("submit", async event => {
        event.preventDefault();
        clearInterval(intervalo);
        const sinResponder = [...document.querySelectorAll(".pregunta-examen")]
            .filter(panel => !panel.querySelector("input:checked"));
        if(!tiempoAgotado && sinResponder.length){
            const resultado = document.getElementById("resultado-examen");
            resultado.hidden = false;
            resultado.className = "resultado-examen aviso-completado";
            resultado.textContent = `Aviso: debes responder las ${sinResponder.length} pregunta${sinResponder.length === 1 ? "" : "s"} restantes antes de terminar el examen.`;
            return;
        }
        let aciertos = 0;
        document.querySelectorAll(".pregunta-examen").forEach(panel => {
            const seleccion = panel.querySelector("input:checked");
            if(seleccion){
                const label = seleccion.closest("label");
                if(seleccion.value === panel.dataset.correcta){
                    aciertos++;
                    label.classList.add("correcta");
                }else{
                    label.classList.add("incorrecta");
                }
            }
        });
        const resultado = document.getElementById("resultado-examen");
        resultado.hidden = false;
        resultado.className = "resultado-examen";
        const porcentaje = aciertos * 10;
        const recompensas = await esperarRecompensas();
        const recompensa = recompensas ? recompensas.registrarActividad("examen", section, 10, aciertos, 10) : null;
        const premio = recompensa && recompensa.sinAciertos
            ? `<p class="premio-nivel">No obtuviste respuestas correctas. No recibirás monedas ni se activará la racha.</p>`
            : recompensa && !recompensa.repetida
            ? `<p class="premio-nivel">Ganaste ${recompensa.nuevasMonedas} monedas. Racha actual: ${recompensa.diasRacha} días.</p>`
            : `<p class="premio-nivel">Este examen ya fue completado antes; no se repiten las monedas.</p>`;
        resultado.innerHTML = `<strong>Resultado final: ${aciertos}/10 respuestas correctas · ${porcentaje}%</strong>
            <p>${porcentaje >= 60 ? "Aprobaste: la siguiente sección ha sido desbloqueada." : "No alcanzaste el 60%. Necesitas obtener al menos 6 respuestas correctas para desbloquear la siguiente sección."}</p>${premio}
            <a class="boton-accion boton-volver-ruta" href="../niveles_matematicas.html">Volver al camino de niveles</a>`;
        examenActivo = false;
        window.removeEventListener("beforeunload", impedirSalidaExamen);
        window.removeEventListener("popstate", impedirRetroceso);
        guardarProgreso(porcentaje >= 60);
        event.currentTarget.querySelector('button[type="submit"]').disabled = true;
    });
}

if(level === 1){
    renderExplicacion();
}else if(level === 10){
    renderExamen();
}else{
    renderEjercicios();
}
