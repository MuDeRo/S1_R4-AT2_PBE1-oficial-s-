//ATIVIDADE 1

const express = require('express');
const app = express();
const PORT = 8081;
const fs =require('fs');


app.get("/usuarios", (req,res)=>{
    try {
        
        const data = fs.readFileSync("./usuarios.json", 'utf-8');
    
        let usuarios = JSON.parse(data);


// ATIVIDADE 2     

        const {nomeUsu} = req.query; 
        
        if (nomeUsu) {
            // O filter percorre o array e devolve apenas os elementos que passarem pela condição
            // Ele não alterra o array original, ele gera um novo (só que filtrado)

            usuarios = usuarios.filter(
                usuario  => usuario.nome.toLowerCase()// toLowerCase = para ignorar maiusculas/minusculas, convertemos tudo para minusculo
                .includes(nomeUsu.toLowerCase()) // includes = se tiver contido (retorna verdadeiro), se não (retorna falso) --- Como se fosse uma aba de pesquisa (que procura a parte solicitada e devolve completa)
            );
        }

        res.status(200).json(usuarios);
    
    } catch (error) {
       
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).json({message: "Erro interno no servidor"});
    
    }
});

app.listen(PORT, ()=>{ 
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
