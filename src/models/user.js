const mongoose = require('mongoose');

const userSchema = mongoose.Schema({
    firstName: {
        type: "String"
    },
    lastName: "String",
    age    : "Number",
    emailId: "String",
    password: "String",
    gender: "String"
});

module.exports = mongoose.model("User", userSchema)