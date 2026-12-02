package com.studix.studix_backend.repository;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import com.studix.studix_backend.model.Usuario;

@Repository
public class Usuariorepository {
    private final JdbcTemplate jdbc;

    public Usuariorepository(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    private static final String COLS =
        "id, nombre_completo, correo, rol, matricula, fotoperfil, grupo_id, creado_a_las";

    private static final RowMapper<Usuario> MAPPER = (rs, n) -> new Usuario(
        rs.getInt("id"),
        rs.getString("nombre_completo"),
        rs.getString("correo"),
        rs.getString("rol"),
        rs.getString("matricula"),
        rs.getString("fotoperfil"),
        rs.getObject("grupo_id", Integer.class),
        rs.getObject("creado_a_las", LocalDateTime.class));

    public List<Usuario> listar() {
        return jdbc.query("SELECT " + COLS + " FROM usuarios", MAPPER);
    }

    public Optional<Usuario> buscarPorId(int id) {
        return jdbc.query("SELECT " + COLS + " FROM usuarios WHERE id = ?", MAPPER, id)
                   .stream().findFirst();
    }
}