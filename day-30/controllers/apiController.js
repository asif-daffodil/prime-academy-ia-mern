import bcrypt from "bcrypt"

const showMessage = (req, res) => {
    const { msg } = req.body
    res.status(200).json({
        message: msg
    })
}

const showPass = async (req, res) => {
    let { pass } = req.body
    pass = await bcrypt.hash(pass, +process.env.SALT)
    res.status(201).json({pass})
}

const login = async (req, res) => {
    let {email, pass} = req.body
    if (!email || email !== "shakib@gmail.com" ) {
        return res.status(401).json({
            message: "Invalid credential"
        })
    }
    const result = await bcrypt.compare(pass, process.env.OLDPASS)

    if (!result) {
        return res.status(401).json({
            message: "Invalid credential"
        })
    }

    res.status(200).json({
        message: "Successfully login"
    })
}

export {
    showMessage,
    showPass,
    login
}