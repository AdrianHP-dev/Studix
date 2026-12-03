
package com.studix.studix_backend;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.studix.studix_backend.model.Horarios;
import com.studix.studix_backend.repository.HorarioRepository;

@RestController
@RequestMapping("/api/horarios")
public class HorariosController {

    private final HorarioRepository repo;

    public HorariosController(HorarioRepository repo) {
        this.repo = repo;
    }

    @GetMapping
    public List<Horarios> listar() {
        return repo.listar();
    }

    @GetMapping("/{id}")
    public Horarios buscarPorId(@PathVariable int id) {
        return repo.buscarPorId(id).orElse(null);
    }
}