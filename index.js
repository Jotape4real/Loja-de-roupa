const express = require('express')
const app = express();
const bodyParser = require ('body-parser')
app.set('view engine', 'ejs');

app.use(bodyParser.urlencoded({extended: true}))


//rotas aqui

app.listen(3000,() => {
    console.log("Servidor rodando em http://localhost:3000")
});



//Vai abrir um ejs = html
//Colocar exatamente o que está no app.get no URL chrome para abrir
// lembrar de ativar o Auto Save


app.get("/lojinha",(req,res) => {
    nome = "lojinha"
    console.log(nome)
    res.render("lojinha",{nome})
});
