package com.otavio.gereciamentotodo.controller;


import com.otavio.gereciamentotodo.model.GerenciarTarefas;
import com.otavio.gereciamentotodo.repository.Repository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping(value = "/api")
@CrossOrigin(origins = "*")
public class ControllerApi {

    @Autowired
    Repository repository;

    @GetMapping("/gerenciartarefas")
    public List<GerenciarTarefas> findAll() {
        return repository.findAll();
    }

    @GetMapping("/gerenciartarefas/{id}")
    public Optional<GerenciarTarefas> findById(@PathVariable Long id) {
        return repository.findById(id);
    }

    @PostMapping("/gerenciartarefa")
    public GerenciarTarefas salvarTarefa(@RequestBody GerenciarTarefas gerenciarTarefas) {
        return repository.save(gerenciarTarefas);
    }

    @PutMapping("/gerenciartarefa")
    public GerenciarTarefas atualizarTarefa(@RequestBody GerenciarTarefas gerenciarTarefas) {
        return repository.save(gerenciarTarefas);
    }

    @DeleteMapping("/gerenciartarefa/{id}")
    public void deletarTarefa(@PathVariable Long id) {
        repository.deleteById(id);
    }

}
