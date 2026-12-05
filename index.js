import express from "express";
import livroRouter from "./src/route/livro.routes.js";

const app = express();

app.use(express.json());
app.use(livroRouter);

app.listen(3000, () => {
    console.log('Servidor ligado na porta 3000...');  
});
