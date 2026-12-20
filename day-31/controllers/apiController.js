import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

export const login = async (req, res) => {
    try {
        const { email = "", password = "" } = req?.body || {}
    
        if (!email.trim() || !password.trim()) {
            return res.status(400).json({
                message: "Email and password are required!"
            })
        }
    
        if (email !== process.env.EMAIL) {
            return res.status(401).json({
                message: "Invalid credential"
            })
        }
    
        const result = await bcrypt.compare(password, process.env.PASS)
        if(!result) {
            return res.status(401).json({
                message: "Invalid credential"
            })
        }
    
        const token = jwt.sign({email}, process.env.JWT_SECRET, { expiresIn: "30d" })

        res.cookie("token", token, {
            httpOnly: true,
            secure: "production",
            sameSite: false,
            maxAge: 30 * 24 * 60 * 60 * 1000
        })
    
        return res.status(200).json({
            message: "Login successfull"
        })
    }catch (error) {
        console.log("login error", error)
        return res.status(500).json({
            message: "Internal server error"
        })
    }
} 

export const getData = (req, res) => {
    res.status(200).json({
        message: "All data found"
    })
}