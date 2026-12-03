
package com.studix.studix_backend.model;

import java.time.LocalTime;

public record Horarios(
    int id,
    Integer docenteId,
    Integer grupoId,
    Integer materiaId,
    String dias,
    LocalTime horaIni,
    LocalTime horaFin
) {}
