
package com.studix.studix_backend;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.studix.studix_backend.model.Tarea;
import com.studix.studix_backend.repository.TareaRepository;

@RestController
@RequestMapping("/api/tareas")
public class TareasController {

    private final TareaRepository repo;

    public TareasController(TareaRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Tarea> listar() {
        return repo.listar();
    }

    @GetMapping("/{id}")
    public Tarea buscarPorId(@PathVariable int id) {
        return repo.buscarPorId(id).orElse(null);
    }
}