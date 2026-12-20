const express = require('express');
const c = require('../controllers/taskController');

const router = express.Router();

router.route('/').get(c.getTasks).post(c.createTask);
router.route('/:id').get(c.getTask).put(c.updateTask).delete(c.deleteTask);

module.exports = router;
