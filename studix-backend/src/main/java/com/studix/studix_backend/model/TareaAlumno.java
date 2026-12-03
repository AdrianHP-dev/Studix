
package com.studix.studix_backend.model;

import java.time.LocalDateTime;

public record TareaAlumno(
    int id,
    Integer alumnoId,
    Integer tareaId,
    String estado,
    LocalDateTime fechaCompletado,
    String evidencias
) {}