//importar o módulo do express para usar suas funcionalidade
const express = require("express");

//cria uma instância do express, que representa o aplicativo web
const app = express();

const PORT = 8081;

app.listen(
    PORT, ()=>{
        console.log(`servidor de usuários rodando na porta ${PORT}`);
    }
);