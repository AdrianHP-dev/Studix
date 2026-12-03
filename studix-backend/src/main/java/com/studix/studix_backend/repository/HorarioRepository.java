package com.studix.studix_backend.repository;

import java.time.LocalTime;
import java.util.List;
import java.util.Optional;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import com.studix.studix_backend.model.Horarios;

@Repository
public class HorarioRepository {

    private final JdbcTemplate jdbc;

    public HorarioRepository(JdbcTemplate jdbc) {
        this.jdbc = jdbc;
    }

    private static final String COLS =
        "id, docente_id, grupo_id, materia_id, dias, hora_ini, hora_fin";

    private static final RowMapper<Horarios> MAPPER = (rs, n) -> new Horarios(
        rs.getInt("id"),
        rs.getObject("docente_id", Integer.class),
        rs.getObject("grupo_id", Integer.class),
        rs.getObject("materia_id", Integer.class),
        rs.getString("dias"),
        rs.getObject("hora_ini", LocalTime.class),
        rs.getObject("hora_fin", LocalTime.class)
    );

    public List<Horarios> listar() {
        return jdbc.query("SELECT " + COLS + " FROM horarios", MAPPER);
    }

    public Optional<Horarios> buscarPorId(int id) {
        return jdbc.query(
            "SELECT " + COLS + " FROM horarios WHERE id = ?",
            MAPPER,
            id
        ).stream().findFirst();
    }
}