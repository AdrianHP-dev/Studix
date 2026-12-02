package com.studix.studix_backend;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.studix.studix_backend.model.Usuario;
import com.studix.studix_backend.repository.Usuariorepository;

@RestController
@RequestMapping("/api/usuarios")
public class UsuariosController {
    private final Usuariorepository repo;

    public UsuariosController(Usuariorepository repo) { this.repo = repo; }

    @GetMapping
    public List<Usuario> listar() { return repo.listar(); }
}