const mongoose = require("mongoose")
const Schema = mongoose.Schema;
const ObjectId = Schema.ObjectId;

const user = new Schema({
    email: {
    type: String,
    unique: true
    },
    password:String,
    name:String
});

const todo = new Schema({
    title:String,
    done:Boolean,   
    userid:ObjectId
});

const UserModel = mongoose.model("user", user);
const TodoModel = mongoose.model("todo",todo);

module.exports = ({
    UserModel,
    TodoModel
});
