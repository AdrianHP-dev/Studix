const StudixRecompensas = (() => {
    const clave = "studix-recompensas";

    function hoyLocal(){
        const ahora = new Date();
        return `${ahora.getFullYear()}-${String(ahora.getMonth() + 1).padStart(2, "0")}-${String(ahora.getDate()).padStart(2, "0")}`;
    }

    function leer(){
        try{
            return JSON.parse(localStorage.getItem(clave)) || {
                monedas: 0,
                diasRacha: 0,
                ultimoDiaActivo: null,
                actividadesCompletadas: {}
            };
        }catch(error){
            return {monedas: 0, diasRacha: 0, ultimoDiaActivo: null, actividadesCompletadas: {}};
        }
    }

    function guardar(datos){
        localStorage.setItem(clave, JSON.stringify(datos));
        actualizarEncabezados(datos);
        return datos;
    }

    function restaurarSiCaduca(datos){
        if(!datos.ultimoDiaActivo) return datos;
        const hoy = new Date(`${hoyLocal()}T00:00:00`);
        const ultimo = new Date(`${datos.ultimoDiaActivo}T00:00:00`);
        const diferencia = Math.round((hoy - ultimo) / 86400000);
        if(diferencia > 1){
            datos.diasRacha = 0;
            datos.ultimoDiaActivo = null;
        }
        return datos;
    }

    function actualizarRacha(datos){
        datos = restaurarSiCaduca(datos);
        const hoy = hoyLocal();
        if(datos.ultimoDiaActivo === hoy) return datos;

        if(!datos.ultimoDiaActivo){
            datos.diasRacha = 1;
        }else{
            const hoyFecha = new Date(`${hoy}T00:00:00`);
            const ultimaFecha = new Date(`${datos.ultimoDiaActivo}T00:00:00`);
            const diferencia = Math.round((hoyFecha - ultimaFecha) / 86400000);
            datos.diasRacha = diferencia === 1 ? datos.diasRacha + 1 : 1;
        }
        datos.ultimoDiaActivo = hoy;
        return datos;
    }

    function actualizarEncabezados(datos){
        document.querySelectorAll(".estadisticas").forEach((elemento, indice) => {
            if(indice % 2 === 0) elemento.textContent = `${datos.diasRacha} Días`;
            if(indice % 2 === 1) elemento.textContent = `${datos.monedas} Monedas`;
        });
        const rachaPerfil = document.querySelector(".tarjeta-estadistica:nth-child(2) .valor-estadistica");
        if(rachaPerfil) rachaPerfil.innerHTML = `${datos.diasRacha} <span> días </span>`;
    }

    function registrarActividad(tipo, seccion, nivel, respuestasCorrectas = 0, totalRespuestas = 1){
        let datos = leer();
        datos = restaurarSiCaduca(datos);
        const actividadId = tipo === "examen"
            ? `examen-${seccion}-${nivel}`
            : `nivel-${seccion}-${nivel}`;

        const correctas = Math.max(0, Math.min(Number(respuestasCorrectas) || 0, Number(totalRespuestas) || 1));
        const total = Math.max(1, Number(totalRespuestas) || 1);
        if(correctas === 0){
            actualizarEncabezados(datos);
            return {
                nuevasMonedas: 0,
                diasRacha: datos.diasRacha,
                monedasTotales: datos.monedas,
                repetida: false,
                sinAciertos: true
            };
        }

        if(datos.actividadesCompletadas[actividadId]){
            actualizarEncabezados(datos);
            return {nuevasMonedas: 0, diasRacha: datos.diasRacha, monedasTotales: datos.monedas, repetida: true};
        }

        let premioMaximo = 0;
        if(tipo === "examen"){
            premioMaximo = 70;
        }else if(nivel <= 3){
            premioMaximo = 20;
        }else if(nivel <= 6){
            premioMaximo = 30;
        }else{
            premioMaximo = 40;
        }
        const monedas = Math.round(premioMaximo * correctas / total);
        if(monedas === 0){
            actualizarEncabezados(datos);
            return {nuevasMonedas: 0, diasRacha: datos.diasRacha, monedasTotales: datos.monedas, repetida: false};
        }

        datos = actualizarRacha(datos);
        datos.monedas += monedas;
        datos.actividadesCompletadas[actividadId] = {
            fecha: hoyLocal(),
            monedas
        };
        guardar(datos);
        return {nuevasMonedas: monedas, diasRacha: datos.diasRacha, monedasTotales: datos.monedas, repetida: false};
    }

    function sincronizar(){
        let datos = restaurarSiCaduca(leer());
        guardar(datos);
        const ahora = new Date();
        const siguienteMedianoche = new Date(
            ahora.getFullYear(),
            ahora.getMonth(),
            ahora.getDate() + 1,
            0, 0, 1
        );
        setTimeout(sincronizar, siguienteMedianoche - ahora);
    }

    return {registrarActividad, sincronizar, leer, hoyLocal};
})();

window.StudixRecompensas = StudixRecompensas;
StudixRecompensas.sincronizar();
