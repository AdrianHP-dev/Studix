package com.studix.studix_backend.repository;

import java.util.List;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.core.RowMapper;
import org.springframework.stereotype.Repository;

import com.studix.studix_backend.model.Materia;

@Repository
public class MateriaRepository {
    private final JdbcTemplate jdbc;

    public MateriaRepository(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    private static final RowMapper<Materia> MAPPER = (rs, n) -> new Materia(
        rs.getInt("id"), rs.getString("nombre_materia"),
        rs.getInt("semestre"), rs.getString("tipo_materia"));

    public List<Materia> listar() {
        return jdbc.query(
            "SELECT id, nombre_materia, semestre, tipo_materia FROM materias", MAPPER);
    }

    public List<Materia> porGrupo(int grupoId) {
        String sql = "SELECT m.id, m.nombre_materia, m.semestre, m.tipo_materia "
                   + "FROM materias m "
                   + "JOIN grupo_materias gm ON gm.materia_id = m.id "
                   + "WHERE gm.grupo_id = ?";
        return jdbc.query(sql, MAPPER, grupoId);
    }
}