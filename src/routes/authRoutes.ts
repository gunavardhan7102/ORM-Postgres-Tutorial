import AuthController from "../controller/authController.js";
import  {Router} from "express";
const router = Router()
import AuthMiddleware from "../middleware/authMiddleware.js";

router.post('/register', AuthController.signUp)
router.post('/login', AuthController.login)
router.get('/user/:id', AuthMiddleware.authenticate, AuthController.getUserById)

export default router
