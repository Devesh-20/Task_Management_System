const User = require("../models/User");

exports.getDashboard = async (req, res) => {
    try {
        const user = await User.findById(req.session.user.id);

        res.render("dashboard/index", {
            title: "Dashboard",
            user,
        });
    } catch (error) {
        console.log(error);
        res.redirect("/auth/login");
    }
};