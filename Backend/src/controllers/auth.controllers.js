const userModel=require("../models/user.model")
const foodpartnerModel=require("../models/foodpartner.model")
const bcrypt=require("bcrypt")
const jwt=require("jsonwebtoken")
// User Registration    

async function Registeruser(req,res){
    const {fullname,email,password}=req.body

    const isuserAlreadyexist=await userModel.findOne({
        email
    })     
    
    if(isuserAlreadyexist){
        return res.status(400).json({
            message:"User Already Exist"
        })
    }


    const hashedPassword=await bcrypt.hash(password,10)


    const newUser=await userModel.create({
        fullname,
        email,
        password:hashedPassword
    })


    const token=jwt.sign({ 
        id:newUser._id,
     },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(200).json({ 
      message:"User Registered Successfully",
      user:{
        _id:newUser._id,
        email:newUser.email,
        fullName:newUser.fullname
      }  
     })
    
}

async function loginUser(req,res) {
    
    const {email,password}=req.body

    const user=await userModel.findOne({email})

    if(!user){
        return res.status(400).json({
            message:"User not found"
        })
    }

    const isPasswordValid=await bcrypt.compare(password,user.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message:"Invalid Password"
        })
    }

    const token=jwt.sign({
        id:user._id,
     },process.env.JWT_SECRET)
     res.cookie("token",token)

     res.status(200).json({
        message:"Login Successful",
        user:{
            _id:user._id,
            fullname:user.fullname,
            email:user.email
        }
     })
}


function logoutUser(req,res){

    res.clearCookie("token")
    res.status(200).json({
        message:"Logout Successful"
    })
}

async function registerFoodPartner(req,res){
 

    const{name,email,password}=req.body;

    const isAccountAlreadyexists=await foodpartnerModel.findOne({email})
    if(isAccountAlreadyexists){
        return res.status(401).json({
            message:"Food partner account already exists"
        })
    }


    const hashedPassword=await bcrypt.hash(password,10)


    const foodPartner=await foodpartnerModel.create({
        name,email,password:hashedPassword
    })

    const token=jwt.sign({
        id:foodPartner._id,
    },process.env.JWT_SECRET)

    res.cookie("token",token)

    res.status(201).json({
        message:"Food Partner Registered Successfully",
        user:{
            _id:foodPartner._id,
            email:foodPartner.email,
            name:foodPartner.name
        }
    })
}

async function loginFoodPartner(req,res){

    const {email,password}=req.body

    const foodPartner=await foodpartnerModel.findOne({email})

    if(!foodPartner){
        return res.status(400).json({
            message:"User not found"
        })
    }

    const isPasswordValid=await bcrypt.compare(password,foodPartner.password)

    if(!isPasswordValid){
        return res.status(400).json({
            message:"Invalid Password"
        })
    }

    const token=jwt.sign({
        id:foodPartner._id,
     },process.env.JWT_SECRET)
     res.cookie("token",token)

     res.status(200).json({
        message:"Login Successful",
        user:{
            _id:foodPartner._id,
            fullname:foodPartner.fullname,
            email:foodPartner.email
        }
     })
}

function logoutFoodPartner(req,res){
    res.clearCookie("token")
    res.status(200).json({
        message:"Logout Successful"
    })
}

module.exports={
Registeruser,
loginUser,
logoutUser,
registerFoodPartner,
   loginFoodPartner,
   logoutFoodPartner

}




