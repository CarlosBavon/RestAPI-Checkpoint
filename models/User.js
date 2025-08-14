//Import mongoose
const mongoose = require('mongoose');

//Define Schema for a User
const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number,
        required: true
    }
});

//Export the model to use it in server.js
module.exports = mongoose.model("User", userSchema);
