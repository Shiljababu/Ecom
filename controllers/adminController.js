import bcrypt from "bcryptjs"
import Users from "../models/userModel.js"
export const adminLogin = async (req, res)=>{
    try{
        const {email, password } = req.body
        if (!email || !password){
            return res.status(400).json({message:"Email and password are required"})    
        }
        const user = await Users.findOne({email})
        if (!user){
            return res.status(401).json({message:"invalid email or password"})
        }
        const isMatch = await bcrypt.compare(password, user.password)
        if (!isMatch){
            return res.status(404).json({message:"Invalid email or password"})
        }
        if (user.role !== "admin") {
            return res.status(403).json({message:"Acess denied: Admins only"})
        }
        req.session.admin = {
            id : user._id,
            name: user.name,
            email:user.email,
            role:user.role,
        }
        res.status(200).json({message:"Admin login successful", admin:req.session.admin,})
    }catch (err) {
        console.error("Admin login error",err)
        res.status(500).json({message:"Server error", error:err.message})
        
    }
}


export const getAllUsers = async (req, res) => {
  try {
    const users = await Users.find()
    res.status(200).json({ message: "All users fetched", users })
  } catch (err) {
    console.error("Get all users error:", err)
    res.status(500).json({ message: "Server error", error: err.message })
  }
}


export const getSingleUser = async (req, res) => {
  try {
    const user = await Users.findById(req.params.id)
    if (!user) return res.status(404).json({ message: "User not found" })
    res.status(200).json({ message: "User fetched", user })
  } catch (err) {
    console.error("Get single user error:", err)
    res.status(500).json({ message: "Server error", error: err.message })
  }
}

export const toggleUserStatus = async (req, res) => {
  try {
    const user = await Users.findById(req.params.id)
    if (!user) return res.status(404).json({ message: "User not found" })

    user.isDisabled = !user.isDisabled
    await user.save()

    res.status(200).json({
      message: `User ${user.isDisabled ? "disabled" : "enabled"} successfully`,
      user,})
  } catch (err) {
    console.error("Toggle user status error:", err)
    res.status(500).json({ message: "Server error", error: err.message })
  }
}