-- Tabela de utilizadores (clientes, funcionários, gestores)
CREATE TABLE utilizadores (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(120) UNIQUE NOT NULL,
    senha VARCHAR(255) NOT NULL,                -- guardar hash na produção (não plain text!)
    tipo ENUM('cliente', 'funcionario', 'gestor') NOT NULL,
    telefone VARCHAR(30),
    data_registo DATETIME DEFAULT CURRENT_TIMESTAMP,
    ultimo_login DATETIME DEFAULT NULL,
    activo TINYINT(1) DEFAULT 1
);

-- Tabela de veículos
CREATE TABLE veiculos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    matricula VARCHAR(20) UNIQUE NOT NULL,
    modelo VARCHAR(100) NOT NULL,
    tipo ENUM('Van', 'Minibus', 'Autocarro', 'Outro') NOT NULL,
    capacidade INT NOT NULL,                    -- número de passageiros
    ano INT,
    quilometragem INT DEFAULT 0,
    estado ENUM('disponivel', 'em-viagem', 'manutencao', 'indisponivel') DEFAULT 'disponivel',
    data_registo DATETIME DEFAULT CURRENT_TIMESTAMP,
    observacoes TEXT
);

-- Tabela de motoristas
CREATE TABLE motoristas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,
    email VARCHAR(120) UNIQUE,
    telefone VARCHAR(30) NOT NULL,
    licenca VARCHAR(50) UNIQUE NOT NULL,
    categoria ENUM('B', 'C', 'D', 'E') NOT NULL,
    validade_licenca DATE NOT NULL,
    disponivel TINYINT(1) DEFAULT 1,
    data_registo DATETIME DEFAULT CURRENT_TIMESTAMP,
    observacoes TEXT
);

-- Tabela de rotas
CREATE TABLE rotas (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nome VARCHAR(150) NOT NULL,                 -- ex: "Luanda - Benguela"
    origem VARCHAR(100) NOT NULL,
    destino VARCHAR(100) NOT NULL,
    distancia_km DECIMAL(10,1),
    duracao_estimada VARCHAR(50),               -- ex: "9h", "8h 30m"
    preco_base DECIMAL(12,2) NOT NULL,          -- preço por passageiro
    activo TINYINT(1) DEFAULT 1,
    data_criacao DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- Tabela principal de serviços / viagens solicitadas
CREATE TABLE servicos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    cliente_id INT NOT NULL,
    rota_id INT NOT NULL,
    data_viagem DATE NOT NULL,
    passageiros INT NOT NULL DEFAULT 1,
    valor_total DECIMAL(12,2) NOT NULL,
    estado ENUM('pendente', 'confirmado', 'em-viagem', 'concluido', 'cancelado') DEFAULT 'pendente',
    pagamento ENUM('pendente', 'pago', 'parcial') DEFAULT 'pendente',
    data_solicitacao DATETIME DEFAULT CURRENT_TIMESTAMP,
    data_confirmacao DATETIME DEFAULT NULL,
    data_pagamento DATETIME DEFAULT NULL,
    veiculo_id INT DEFAULT NULL,
    motorista_id INT DEFAULT NULL,
    observacoes TEXT,

    FOREIGN KEY (cliente_id)   REFERENCES utilizadores(id) ON DELETE RESTRICT,
    FOREIGN KEY (rota_id)      REFERENCES rotas(id) ON DELETE RESTRICT,
    FOREIGN KEY (veiculo_id)   REFERENCES veiculos(id) ON DELETE SET NULL,
    FOREIGN KEY (motorista_id) REFERENCES motoristas(id) ON DELETE SET NULL
);

-- Tabela de movimentos financeiros (receitas e despesas)
CREATE TABLE financeiro (
    id INT AUTO_INCREMENT PRIMARY KEY,
    tipo ENUM('receita', 'despesa') NOT NULL,
    categoria VARCHAR(100) NOT NULL,
    descricao TEXT NOT NULL,
    valor DECIMAL(12,2) NOT NULL,
    data DATE NOT NULL,
    servico_id INT DEFAULT NULL,                -- ligar à receita de serviço específico
    utilizador_id INT DEFAULT NULL,             -- quem registou
    data_registo DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (servico_id)    REFERENCES servicos(id)    ON DELETE SET NULL,
    FOREIGN KEY (utilizador_id) REFERENCES utilizadores(id) ON DELETE SET NULL
);

-- Tabela de notificações (opcional - para histórico)
CREATE TABLE notificacoes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    utilizador_id INT NOT NULL,                 -- para quem foi enviada
    tipo VARCHAR(50) NOT NULL,                  -- confirmação, lembrete, atraso, etc
    mensagem TEXT NOT NULL,
    lida TINYINT(1) DEFAULT 0,
    data_envio DATETIME DEFAULT CURRENT_TIMESTAMP,

    FOREIGN KEY (utilizador_id) REFERENCES utilizadores(id) ON DELETE CASCADE
);

-- Índices úteis para melhorar performance
CREATE INDEX idx_servicos_cliente ON servicos(cliente_id);
CREATE INDEX idx_servicos_estado ON servicos(estado);
CREATE INDEX idx_servicos_data_viagem ON servicos(data_viagem);
CREATE INDEX idx_financeiro_tipo_data ON financeiro(tipo, data);