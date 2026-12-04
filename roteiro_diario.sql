-- Apagando o Banco de Dados
DROP DATABASE dbRoteiroDiario;

-- Criando o Banco de Dados
CREATE DATABASE dbRoteiroDiario;

-- Acessando o Banco de Dados Criado
USE dbRoteiroDiario;

-- Criando as tabelas do Banco de Dados
CREATE TABLE tbRegistrosDiarios(
    codReg INT AUTO_INCREMENT PRIMARY KEY,
    atividade VARCHAR (100) NOT NULL,
    status_atv VARCHAR (50)
);

CREATE TABLE tbValores(
    codVal INT AUTO_INCREMENT PRIMARY KEY,
    tbregistrosdiarios_codreg INT NOT NULL,
    CONSTRAINT fk_tbvalores_tbregistrosdiarios FOREIGN KEY (tbregistrosdiarios_codreg) REFERENCES tbRegistrosDiarios (codReg) ON DELETE CASCADE ON UPDATE CASCADE
);

CREATE TABLE tbInstrutores(
    codInst INT AUTO_INCREMENT PRIMARY KEY,
    nome_inst VARCHAR (100) NOT NULL,
    especialidade VARCHAR (100),
    telefone VARCHAR (20)
);

CREATE TABLE tbEquipamentos(
    codEquip INT AUTO_INCREMENT PRIMARY KEY,
    nome_equip VARCHAR (100) NOT NULL,
    quantidade INT,
    status_equip VARCHAR (50)
);

-- Visualizando as Tabelas Criadas
SHOW TABLES;

-- Visualizando as Estruturas das Tabelas Criadas
DESC tbRegistrosDiarios;
DESC tbInstrutores;

-- Inserindo Registros nas Tabelas:

--Registros Diários:
INSERT into tbRegistrosDiarios(atividade, status_atv)
VALUES ('Arco & Flecha', 'emprestado');
INSERT into tbRegistrosDiarios(atividade, status_atv)
VALUES ('Canoagem', 'disponível');
INSERT into tbRegistrosDiarios(atividade, status_atv)
VALUES ('Hipismo', 'reservado');
INSERT into tbRegistrosDiarios(atividade, status_atv)
VALUES ('Paraquedismo', 'alugado');
INSERT into tbRegistrosDiarios(atividade, status_atv)
VALUES ('Escalagem', 'alugado');

--Instrutores:
INSERT into tbInstrutores(nome_inst, especialidade, telefone)
VALUES ('Josue', 'Arco & Flecha', '50958211654');
INSERT into tbInstrutores(nome_inst, especialidade, telefone)
VALUES ('Nubia', 'Canoagem', '50968211655');
INSERT into tbInstrutores(nome_inst, especialidade, telefone)
VALUES ('Romualdo', 'Hipismo', '50978211656');
INSERT into tbInstrutores(nome_inst, especialidade, telefone)
VALUES ('Arsenio', 'Paraquedismo', '50988211657');
INSERT into tbInstrutores(nome_inst, especialidade, telefone)
VALUES ('Roseli', 'Escalagem', '50998211658');

--Equipamentos:
INSERT into tbEquipamentos(nome_equip, quantidade, status_equip)
VALUES ('Arco', '3', 'Emprestado');
INSERT into tbEquipamentos(nome_equip, quantidade, status_equip)
VALUES ('Remo', '2', 'Alugado');
INSERT into tbEquipamentos(nome_equip, quantidade, status_equip)
VALUES ('Bota', '2', 'Diponível');
INSERT into tbEquipamentos(nome_equip, quantidade, status_equip)
VALUES ('Paraquedas', '3', 'Disponível');
INSERT into tbEquipamentos(nome_equip, quantidade, status_equip)
VALUES ('Corda', '5', 'Emprestado');

-- Visualizando os Registros/Dados nas Tabelas
SELECT * FROM tbRegistrosDiarios;
SELECT * FROM tbInstrutores;
SELECT * FROM tbEquipamentos;

-- Busca por Nome
--Registros Diários:
SELECT * FROM 
    tbRegistrosDiarios
WHERE
    atividade
LIKE
    '%i%';

--Instrutores:
SELECT * FROM 
    tbInstrutores
WHERE
    nome_inst
LIKE
    '%i%';

--Equipamentos:
SELECT * FROM 
    tbEquipamentos
WHERE
    nome_equip
LIKE
    '%i%';

-- Busca por Código

--Registros Diários:
SELECT * FROM 
    tbRegistrosDiarios
WHERE
    codReg = 3;

--Instrutores:
SELECT * FROM 
    tbInstrutores
WHERE
    codInst = 4;

--Equipamentos
SELECT * FROM 
    tbEquipamentos
WHERE
    codEquip = 2;

-- Alterando Registros Diários:

-- UPDATE tbRegistrosDiarios SET atividade=?, status_atv=? WHERE codReg=?;

-- UPDATE tbInstrutores SET nome_inst=?, especialidade=?, telefone=? WHERE codReg=?;

-- UPDATE tbEquipamentos SET nome_equip=?, quantidade=?, status_equip=? WHERE codEquip=?;


-- Excluindo Registros Diários:

-- delete from tbRegistrosDiarios where codReg = ?

-- delete from tbInstrutores where codInst = ?

-- delete from tbEquipamentos where codEquip = ?



--Referências:

-- Novos Registros Diários:
--  {
--         "atividade": "Jiu-Jitsu",
--         "status_atv": "disponivel"
--     }

-- Cadastrar novos Instrutores:
-- {
--         "nome_inst": "Oscar",
--         "especialidade": "Jiu-Jitsu",
--         "telefone": "50958211354"
--     }

-- Atualizar um Instrutor Existente
-- {
--         "nome_inst": "Cezar",
--         "especialidade": "Jiu-Jitsu",
--         "telefone": "50958211351"
--     }

-- Cadastrar Novo Equipamento:
-- {
--         "nome_equip": "Cordão",
--         "quantidade": "2",
--         "status_equip": "Disponível"
--     }

-- Atualizar um Equipamento Existente:
-- {
--         "nome_equip": "Cordão",
--         "quantidade": "2",
--         "status_equip": "Alugado"
--     }