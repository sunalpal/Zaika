const expess=require("express")
const router=expess.Router()
const authController=require("../controllers/auth.controllers")

//user auth APIs
router.post("/user/register",authController.Registeruser)
router.post("/user/login",authController.loginUser)
router.get("/user/logout",authController.logoutUser)


//Food Partner auth APIs
router.post('/food-partner/register',authController.registerFoodPartner)
router.post('/food-partner/login',authController.loginFoodPartner)
router.get('/food-partner/logout',authController.logoutFoodPartner)

module.exports=router