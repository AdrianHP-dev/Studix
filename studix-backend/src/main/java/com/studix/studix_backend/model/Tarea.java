
package com.studix.studix_backend.model;

import java.time.LocalDateTime;

public record Tarea(
    int id,
    Integer profesorId,
    Integer materiaId,
    Integer grupoId,
    String titulo,
    String descripcion,
    String tipoTarea,
    Integer xpRecompensa,
    LocalDateTime fechaLimite,
    LocalDateTime createdAt
) {}
