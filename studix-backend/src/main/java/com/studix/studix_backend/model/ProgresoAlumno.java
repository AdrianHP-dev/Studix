
package com.studix.studix_backend.model;

import java.time.LocalDate;

public record ProgresoAlumno(
    int id,
    Integer alumnoId,
    Integer xpTotal,
    Integer monedasTotal,
    Integer nivelActual,
    Integer diasRacha,
    LocalDate ultimoDiaActivo
) {}