package com.studix.studix_backend.model;
import java.time.LocalDateTime;
public record Usuario (int id, String nombreCompleto, String correo,
    String rol, String matricula, String fotoperfil, Integer grupoId,
    LocalDateTime creadoALas
) {}