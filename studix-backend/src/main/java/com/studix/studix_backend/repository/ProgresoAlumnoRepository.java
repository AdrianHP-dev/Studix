
package com.studix.studix_backend.repository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import com.studix.studix_backend.model.ProgresoAlumno;

@Repository
public class ProgresoAlumnoRepository {

    private final JdbcTemplate jdbc;

    public ProgresoAlumnoRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final String COLS =
        "id, alumno_id, xp_total, monedas_total, nivel_actual, dias_racha, ultimo_dia_activo";

    private static final RowMapper<ProgresoAlumno> MAPPER = (rs, n) -> new ProgresoAlumno(
        rs.getInt("id"),
        rs.getObject("alumno_id", Integer.class),
        rs.getInt("xp_total"),
        rs.getInt("monedas_total"),
        rs.getInt("nivel_actual"),
        rs.getInt("dias_racha"),
        rs.getObject("ultimo_dia_activo", LocalDate.class)
    );

    public List<ProgresoAlumno> listar() {
        return jdbc.query(
            "SELECT " + COLS + " FROM progreso_alumno",
            MAPPER
        );
    }

    public Optional<ProgresoAlumno> buscarPorId(int id) {
        return jdbc.query(
            "SELECT " + COLS + " FROM progreso_alumno WHERE id = ?",
            MAPPER,
            id
        ).stream().findFirst();
    }

    public Optional<ProgresoAlumno> buscarPorAlumno(int alumnoId) {
        return jdbc.query(
            "SELECT " + COLS + " FROM progreso_alumno WHERE alumno_id = ?",
            MAPPER,
            alumnoId
        ).stream().findFirst();
    }
}