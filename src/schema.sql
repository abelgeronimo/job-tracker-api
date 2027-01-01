--É necessario criar a TABLE empresa antes de criar a TABLE candidaturas
CREATE TABLE empresa(
id  SERIAL PRIMARY KEY,
nome VARCHAR(100) NOT NULL);

CREATE TABLE candidaturas
(id SERIAL PRIMARY KEY,
empresa_id INT REFERENCES empresa(id) NOT NULL,
vaga VARCHAR(100) NOT NULL,
status VARCHAR(40) NOT NULL,
data_criacao TIMESTAMP DEFAULT CURRENT_TIMESTAMP);