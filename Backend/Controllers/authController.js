const User = require("../Models/User.Model");

const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

const signupController = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({ status: "N", message: "All fields are required" })
        }

        const existUser = await User.findOne({ email });

        if (existUser) {
            return res.status(200).json({ status: "Y", message: "User Already Exists" })

        }
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User({ name, email, password: hashedPassword });
        await newUser.save();
        return res.status(201).json({ status: "Y", message: "User registered successfully" })


    } catch (error) {
        return res.status(500).json(
            {
                status: "N",
                error: "Internal Server Error",

            }
        )
    }
}

const loginController = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({ status: "N", message: "All fields are required" })
        }

        const existUser = await User.findOne({ email });

        if (!existUser) {
            return res.status(400).json({ status: "Y", message: "Invalid Email or Password" })

        }

        const isValidPassword = await bcrypt.compare(password, existUser.passowrd);

        if (!isValidPassword) {
            return res.status(400).json({ status: "Y", message: "Invalid Password" })

        }

        const token = jwt.sign({
            userId: existUser._id,
            email: existUser.email,
            name: existUser.name,
        }, process.env.JWT_SECRET, { expiresIn: "1h" })


        return res.status(200).json({ status: "Y", message: "Logged in successfully", token, 
            user: { id: existUser._id, name: existUser.name, email: existUser.email } })


    } catch (error) {
        return res.status(500).json(
            {
                status: "N",
                error: "Internal Server Error",

            }
        )
    }
}



module.exports = {
    signupController,
    loginController
}