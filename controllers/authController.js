const bcrypt = require("bcrypt");
const User = require("../models/User");

exports.getRegister = (req, res) => {
    res.render("auth/register", {
        title: "Register",
    });
};

exports.registerUser = async (req, res) => {
    try {
        const { name, email, password, confirmPassword } = req.body;

        if (!name || !email || !password || !confirmPassword) {
            return res.send("All fields are required");
        }

        if (password !== confirmPassword) {
            return res.send("Passwords do not match");
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.send("Email already registered");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const user = new User({
            name,
            email,
            password: hashedPassword,
        });

        await user.save();

        res.redirect("/auth/login");
    } catch (error) {
        console.error(error);
        res.send("Something went wrong");
    }
};