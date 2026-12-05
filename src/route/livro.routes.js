import livroController from  "../controller/livro.controller.js";

import { Router } from "express";

const livroRouter = Router();

livroRouter.post("/livro", livroController.createLivroController);

livroRouter.get("/livro", livroController.readAllLivroController);

livroRouter.delete("/livro/:id", livroController.deleteLivroController);

livroRouter.put("/livro/:id", livroController.updateLivroController);

export default livroRouter;