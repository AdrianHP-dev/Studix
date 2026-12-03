
package com.studix.studix_backend;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.studix.studix_backend.model.ProgresoAlumno;
import com.studix.studix_backend.repository.ProgresoAlumnoRepository;

@RestController
@RequestMapping("/api/progreso-alumno")
public class ProgresoAlumnoController {

    private final ProgresoAlumnoRepository repo;

    public ProgresoAlumnoController(ProgresoAlumnoRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<ProgresoAlumno> listar() {
        return repo.listar();
    }

    @GetMapping("/{id}")
    public ProgresoAlumno buscarPorId(@PathVariable int id) {
        return repo.buscarPorId(id).orElse(null);
    }

    @GetMapping("/alumno/{alumnoId}")
    public ProgresoAlumno buscarPorAlumno(@PathVariable int alumnoId) {
        return repo.buscarPorAlumno(alumnoId).orElse(null);
    }
}