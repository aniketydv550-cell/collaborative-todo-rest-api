const router = require('express').Router();
const controller = require('../controllers/taskController');

router.route('/')
  .post(controller.createTask)
  .get(controller.getTasks);

router.route('/:id')
  .get(controller.getTask)
  .put(controller.updateTask)
  .patch(controller.updateTask)
  .delete(controller.deleteTask);

module.exports = router;
