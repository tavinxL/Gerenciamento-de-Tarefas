package com.otavio.gereciamentotodo.model;


import jakarta.persistence.*;

import java.time.LocalDate;

@Entity
@Table(name = "gerecimento_de_tarefas")


public class GerenciarTarefas {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String nometarefa;
    @Column(columnDefinition = "TEXT")
    private String descricao;
    @Enumerated(EnumType.STRING)
    private StatusTarefa status;
    private LocalDate dataInicio;
    private LocalDate dataFim;

    public GerenciarTarefas() {
    }

    public GerenciarTarefas(String nometarefa, String descricao, StatusTarefa status, LocalDate dataInicio, LocalDate dataFim) {
        this.nometarefa = nometarefa;
        this.descricao = descricao;
        this.status = status;
        if (dataFim.isBefore(dataInicio)) {
            throw new IllegalStateException("A data de abertura não pode ser anterior a data de previsão");
        }
        this.dataInicio = dataInicio;
        this.dataFim = dataFim;
    }

    public void setStatus(StatusTarefa status) {
        if (this.status == StatusTarefa.CONCLUIDO) {
            return;
        }
        this.status = status;
    }

    @Override
    public String toString() {
        StringBuilder sb = new StringBuilder();
        sb.append("Id: " + id + "\n");
        sb.append("Nome Tarefa: " + this.nometarefa);
        sb.append("Descrição: " + this.descricao);
        sb.append("Status: " + this.status);
        sb.append("Data de Abertura: " + this.dataInicio);
        sb.append("Data de Fim: " + this.dataFim);

        return sb.toString();

    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getNometarefa() {
        return nometarefa;
    }

    public void setNometarefa(String nometarefa) {
        this.nometarefa = nometarefa;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public StatusTarefa getStatus() {
        return status;
    }

    public LocalDate getDataInicio() {
        return dataInicio;
    }

    public void setDataInicio(LocalDate dataInicio) {
        this.dataInicio = dataInicio;
    }

    public LocalDate getDataFim() {
        return dataFim;
    }

    public void setDataFim(LocalDate dataFim) {
        this.dataFim = dataFim;
    }
}
