import { Router } from 'express';
import * as tagihan from '../controllers/tagihanController.js';
import { validateId, validateTagihan, validateLunas } from '../middlewares/validator.js';

const router = Router();

router.get('/', tagihan.getAll);
router.get('/:id', validateId, tagihan.getById);
router.post('/', validateTagihan, tagihan.create);
router.put('/:id', validateId, validateTagihan, tagihan.update);
router.patch('/:id/lunas', validateId, validateLunas, tagihan.setLunas);
router.delete('/:id', validateId, tagihan.remove);

export default router;