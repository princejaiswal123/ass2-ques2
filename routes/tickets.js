const express = require('express');
const router = express.Router();
  const ctrl = require('../controllers/ticketsController');
 const check = require('../middlewares/dataCheck');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
 router.post('/', check, ctrl.create)
router.put('/:id', ctrl.update)
 router.delete('/:id', ctrl.delete)
router.patch('/:id/resolve', ctrl.resolve)
module.exports = router