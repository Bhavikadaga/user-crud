const mongoose = require('mongoose');

mongoose.connect("mongodb://127.0.0.1:27017/testapp1");

const userSchema = mongoose.Schema({
    name: String,
    email: String,
    image: String //string beacuse we are gonna write url
});

module.exports = mongoose.model('user', userSchema);