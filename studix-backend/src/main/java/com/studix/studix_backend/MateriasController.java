package com.studix.studix_backend;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.studix.studix_backend.model.Materia;
import com.studix.studix_backend.repository.MateriaRepository;

@RestController
@RequestMapping("/api/materias")
public class MateriasController {
    private final MateriaRepository repo;

    public MateriasController(MateriaRepository repo) { this.repo = repo; }

    @GetMapping
    public List<Materia> listar() { return repo.listar(); }

    @GetMapping("/grupo/{grupoId}")
    public List<Materia> porGrupo(@PathVariable int grupoId) {
        return repo.porGrupo(grupoId);
    }
}