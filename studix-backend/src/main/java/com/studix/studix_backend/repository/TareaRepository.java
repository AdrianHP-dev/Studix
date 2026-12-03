
package com.studix.studix_backend.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import com.studix.studix_backend.model.Tarea;

@Repository
public class TareaRepository {

    private final JdbcTemplate jdbc;

    public TareaRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final String COLS =
        "id, profesor_id, materia_id, grupo_id, titulo, descripcion, " +
        "tipo_tarea, xp_recompensa, fecha_limite, created_at";

    private static final RowMapper<Tarea> MAPPER = (rs, n) -> new Tarea(
        rs.getInt("id"),
        rs.getObject("profesor_id", Integer.class),
        rs.getObject("materia_id", Integer.class),
        rs.getObject("grupo_id", Integer.class),
        rs.getString("titulo"),
        rs.getString("descripcion"),
        rs.getString("tipo_tarea"),
        rs.getObject("xp_recompensa", Integer.class),
        rs.getObject("fecha_limite", LocalDateTime.class),
        rs.getObject("created_at", LocalDateTime.class)
    );

    public List<Tarea> listar() {
        return jdbc.query(
            "SELECT " + COLS + " FROM tareas",
            MAPPER
        );
    }

    public Optional<Tarea> buscarPorId(int id) {
        return jdbc.query(
            "SELECT " + COLS + " FROM tareas WHERE id = ?",
            MAPPER,
            id
        ).stream().findFirst();
    }
}
