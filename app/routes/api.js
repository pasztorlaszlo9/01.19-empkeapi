import Router from 'express'
const router = Router()

import AuthController from '../controllers/authController.js';
import UserController from '../controllers/userController.js';
import verifyToken from '../middleware/authjwt.js';
import EmployeeController from '../controllers/employeeController.js';
import isAdmin from '../middleware/authAdmin.js';
import checkRole from '../middleware/checkRole.js';
 
router.post('/register', AuthController.register)
router.post('/login', AuthController.login)
router.get('/users', [verifyToken], UserController.index)
router.get('/users/:id', [verifyToken], UserController.show)
router.put('/users/:id/password', [verifyToken], UserController.updatePassword)

router.get('/employees',[verifyToken], EmployeeController.index);
router.get('/employees/:id', [verifyToken], EmployeeController.show);
router.post('/employees', [verifyToken], EmployeeController.store);
router.put('/employees/:id', [verifyToken], EmployeeController.update);
router.delete('/employees/:id', [verifyToken, isAdmin], EmployeeController.destroy);

export default router
