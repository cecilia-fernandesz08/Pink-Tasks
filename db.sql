CREATE database pink_tasks;

USE pink_tasks;

CREATE TABLE tarefas (
    id INT AUTO_INCREMENT PRIMARY KEY not null,
    titulo VARCHAR(100) NOT NULL,
    descricao VARCHAR(255),
    prioridade VARCHAR(20) NOT NULL,
    status VARCHAR(20) NOT NULL
);

DESCRIBE tarefas;

select * from tarefas;