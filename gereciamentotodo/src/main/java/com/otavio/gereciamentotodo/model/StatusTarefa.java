package com.otavio.gereciamentotodo.model;

public enum StatusTarefa {
    CONCLUIDO("Concluído"),
    EM_ANDAMENTO("Em andamento"),
    NAO_COMECADA("Não começamos o serviço");

    private String descricao;

    StatusTarefa(String descricao) {
        this.descricao = descricao;
    }

    public String getDescricao() {
        return descricao;
    }
}
