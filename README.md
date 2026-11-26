# Gerenciamento de Tarefas

> Aplicação web para cadastrar, acompanhar, editar e excluir tarefas.

O projeto reúne uma API REST em Java com Spring Boot e uma interface web simples. Cada tarefa possui nome, descrição, status e datas de início e fim. Os dados são persistidos em um banco MySQL.

## Tecnologias

- Java 27
- Spring Boot
- Spring Web MVC
- Spring Data JPA / Hibernate
- MySQL
- HTML, CSS e JavaScript
- Maven

## Pré-requisitos

- JDK compatível com a versão definida em `gereciamentotodo/pom.xml` (`27`)
- MySQL em execução

## Configuração

1. Crie ou use o banco `gereciamentotodo` no MySQL. A configuração atual permite criá-lo automaticamente.
2. Confira usuário, senha e URL do banco em `gereciamentotodo/src/main/resources/application.properties` e ajuste para o seu ambiente.
3. Na pasta `gereciamentotodo`, inicie a aplicação:

   ```bash
   ./mvnw spring-boot:run
   ```

   No Windows, use:

   ```bat
   mvnw.cmd spring-boot:run
   ```

4. Acesse `http://localhost:8080` no navegador.

## Funcionalidades

- Criar tarefas com nome, descrição, status e datas.
- Listar tarefas e filtrar por status.
- Editar tarefas existentes.
- Excluir tarefas.
- Persistir os dados no MySQL.

## API

As rotas da API usam o prefixo `/api`:

| Método | Rota | Ação |
| --- | --- | --- |
| `GET` | `/api/gerenciartarefas` | Lista todas as tarefas |
| `GET` | `/api/gerenciartarefas/{id}` | Busca uma tarefa pelo ID |
| `POST` | `/api/gerenciartarefa` | Cria uma tarefa |
| `PUT` | `/api/gerenciartarefa` | Cria ou atualiza uma tarefa |
| `DELETE` | `/api/gerenciartarefa/{id}` | Exclui uma tarefa pelo ID |

Os status disponíveis são `NAO_COMECADA`, `EM_ANDAMENTO` e `CONCLUIDO`.

## Estrutura

O código da aplicação fica em `gereciamentotodo/`. A interface está em `src/main/resources/static`, e a API, os modelos e o repositório ficam em `src/main/java`.
