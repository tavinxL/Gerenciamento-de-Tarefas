package com.otavio.gereciamentotodo.repository;

import com.otavio.gereciamentotodo.model.GerenciarTarefas;
import org.springframework.data.jpa.repository.JpaRepository;

public interface Repository extends JpaRepository<GerenciarTarefas, Long> {
}
