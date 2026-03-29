import {Router} from 'express';
import { articleQuerySchema, createArticleSchema, updateArticleSchema } from '../schemas/article.schema';
import { validate } from '../middlewares/validate.middleware.js';
import { createArticleController, deleteArticleController, getArticleByIdController, getArticlesController, updateArticleController } from '../controllers/article.controller';


const router = Router();

router.get('/',validate(articleQuerySchema),getArticlesController);
router.get('/:id',getArticleByIdController);
router.post('/',validate(createArticleSchema),createArticleController);
router.put('/:id',validate(updateArticleSchema),updateArticleController);
router.delete('/:id',deleteArticleController);

export default router;