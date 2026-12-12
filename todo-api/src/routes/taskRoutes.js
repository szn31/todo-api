const express = require('express');
const controller = require('../controllers/taskController');
const validateTask = require('../middleware/validateTask');
const validateId = require('../middleware/validateId');

const router = express.Router();

router.param('id', validateId); // runs for every route that has :id

router
  .route('/')
  .post(validateTask('create'), controller.createTask)
  .get(controller.getTasks);

router
  .route('/:id')
  .get(controller.getTask)
  .put(validateTask('replace'), controller.replaceTask)
  .patch(validateTask('partial'), controller.updateTask)
  .delete(controller.deleteTask);

module.exports = router;
