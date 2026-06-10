import { Router } from "express";
import * as userController from "../controllers/user.controller.js"
import validate from "../middlewares/validate.js";
import protect from '../middlewares/protect.js';
import { createUserSchema , updateUserSchema } from "../validators/user.validator.js";

const router = Router()

router.get('/', protect, userController.getAllUsers)
router.get('/:id', protect, userController.getUserById)
router.patch('/:id', protect, validate(updateUserSchema), userController.updateUser)
router.delete('/:id', protect, userController.deleteUser)

export default router