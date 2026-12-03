package com.studix.studix_backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import com.studix.studix_backend.model.Grupo;

@Repository
public class GrupoRepository {
    private final JdbcTemplate jdbc;

    public GrupoRepository(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    private static final RowMapper<Grupo> MAPPER = (rs, n) ->
        new Grupo(rs.getInt("id"), rs.getString("grupo"), rs.getString("turno"));

    public List<Grupo> listar() {
        return jdbc.query("SELECT id, grupo, turno FROM grupos", MAPPER);
    }

    public Optional<Grupo> buscarPorId(int id) {
        return jdbc.query("SELECT id, grupo, turno FROM grupos WHERE id = ?", MAPPER, id)
                   .stream().findFirst();
    }
}