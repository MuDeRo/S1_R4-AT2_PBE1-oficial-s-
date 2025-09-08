const express = require('express');
const app = express();
const PORT = 8081;
const fs =require('fs');


app.get("/livros", (req,res)=>{
    try {
         const data = fs.readFileSync("./livros.json", 'utf-8');

        //Transformas json em objeto JavaScript
        let livros = JSON.parse(data);

        // TITULO
        const {tituloLiv} = req.query; 

        if (tituloLiv) {
            // O filter percorre o array e devolve apenas os elementos que passarem pela condição
            // Ele não alterra o array original, ele gera um novo (só que filtrado)

            livros = livros.filter(
                livro  => livro.titulo.toLowerCase()// toLowerCase = para ignorar maiusculas/minusculas, convertemos tudo para minusculo
                .includes(tituloLiv.toLowerCase()) // includes = se tiver contido (retorna verdadeiro), se não (retorna falso) --- Como se fosse uma aba de pesquisa (que procura a parte solicitada e devolve completa)
            );
        }

        //AUTOR
        const{autorLiv} = req.query;

        if (autorLiv) {
            

            livros = livros.filter(
                livro  => livro.autor.toLowerCase()// toLowerCase = para ignorar maiusculas/minusculas, convertemos tudo para minusculo
                .includes(autorLiv.toLowerCase()) // includes = se tiver contido (retorna verdadeiro), se não (retorna falso) --- Como se fosse uma aba de pesquisa (que procura a parte solicitada e devolve completa)
            );
        }

        //ANO
        const{anoLiv} = req.query;

        if (anoLiv) {

            produtos = produtos.filter(
                
                (produto) => produto.ano <= parseFloat(anoLiv) // <= até tanto, >= no mínimo tanto
            )

        }

        res.status(200).json(livros);
    
    } catch (error) {
        console.error("Erro ao ler o arquivo JSON:", error);
        res.status(500).json({message: "Erro interno no servidor"});
    }


});

app.listen(PORT, ()=>{ 
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});
