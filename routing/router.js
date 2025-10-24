const express = require('express')
const userController = require('../controllers/userControllers')
const bookController = require("../controllers/bookController")
const jwtMiddleware = require('../middlewares/jwtMiddleware')
const multerConfig = require('../middlewares/imgMulterMiddleware')
const router = express.Router()

// register
router.post('/register', userController.registerController)

// login
router.post('/login', userController.loginController)

// Googlelogin
router.post('/google-login', userController.googleLoginController)

// add book
router.post("/add-book", jwtMiddleware,multerConfig.array('uploadImg',3), bookController.addBookController)

//get home book

router.get("/home-books",bookController.getHomeBooks)

module.exports = router

//get all book

router.get("/all-books",jwtMiddleware,bookController.getAllBooks)

module.exports = router

//view book

router.get("/books/:id/view",jwtMiddleware,bookController.viewBookController)

//get user book

router.get('/user-books',jwtMiddleware,bookController.getAllUserBooksController)

//get user bought book

router.get('/user-bought-books',jwtMiddleware,bookController.getAllUserBoughtBooksController)

//delete user book

router.delete('/user-books/:id/remove',jwtMiddleware,bookController.deleteUserBookController)

module.exports = router

