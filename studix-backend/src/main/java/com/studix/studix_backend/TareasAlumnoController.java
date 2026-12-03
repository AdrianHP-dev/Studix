
package com.studix.studix_backend;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.studix.studix_backend.model.TareaAlumno;
import com.studix.studix_backend.repository.TareaAlumnoRepository;

@RestController
@RequestMapping("/api/tareas-alumno")
public class TareasAlumnoController {

    private final TareaAlumnoRepository repo;

    public TareasAlumnoController(TareaAlumnoRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<TareaAlumno> listar() {
        return repo.listar();
    }

    @GetMapping("/{id}")
    public TareaAlumno buscarPorId(@PathVariable int id) {
        return repo.buscarPorId(id).orElse(null);
    }

    @GetMapping("/alumno/{alumnoId}")
    public List<TareaAlumno> buscarPorAlumno(@PathVariable int alumnoId) {
        return repo.buscarPorAlumno(alumnoId);
    }
}