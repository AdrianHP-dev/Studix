
package com.studix.studix_backend.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import com.studix.studix_backend.model.TareaAlumno;

@Repository
public class TareaAlumnoRepository {

    private final JdbcTemplate jdbc;

    public TareaAlumnoRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final String COLS =
        "id, alumno_id, tarea_id, estado, fecha_completado, evidencias";

    private static final RowMapper<TareaAlumno> MAPPER = (rs, n) -> new TareaAlumno(
        rs.getInt("id"),
        rs.getObject("alumno_id", Integer.class),
        rs.getObject("tarea_id", Integer.class),
        rs.getString("estado"),
        rs.getObject("fecha_completado", LocalDateTime.class),
        rs.getString("evidencias")
    );

    public List<TareaAlumno> listar() {
        return jdbc.query(
            "SELECT " + COLS + " FROM tareas_alumno",
            MAPPER
        );
    }

    public Optional<TareaAlumno> buscarPorId(int id) {
        return jdbc.query(
            "SELECT " + COLS + " FROM tareas_alumno WHERE id = ?",
            MAPPER,
            id
        ).stream().findFirst();
    }

    public List<TareaAlumno> buscarPorAlumno(int alumnoId) {
        return jdbc.query(
            "SELECT " + COLS + " FROM tareas_alumno WHERE alumno_id = ?",
            MAPPER,
            alumnoId
        );
    }
}