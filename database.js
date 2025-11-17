const mongoose = require("mongoose");

const connect = mongoose.connect("mongodb://localhost:27017/My-Database");

// check if database is connected
connect
  .then(() => {
    console.log("Database connected successfully");
  })
  .catch((err) => {
    // Added 'err' to catch the specific error object
    console.error("Database not connected:", err); // Log the actual error for debugging
  });

// creation of Schema
const signupSchema = new mongoose.Schema({
  userName: {
    type: String,
    required: true,
  },
  password: {
    type: String,
    required: true,
  },
  passwordConfirm: {
    type: String,
    required: true,
  },
});

const registerSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  course: {
    type: String,
    required: true,
  },
  age: {
    type: Number,
    required: true,
  },
  state: {
    type: String,
    required: true,
  },
});

const feedbackSchema = new mongoose.Schema({
  firstName: {
    type: String,
    required: true,
  },
  lastName: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  feedback: {
    type: String,
    required: true,
  },
  // date: {
  //   default : true,
  // },
});

// Creation of model
const collectionTwo = new mongoose.model("signups", signupSchema);
const collection = new mongoose.model("users", registerSchema);
const collectionThree = new mongoose.model("feedbacks", feedbackSchema);

module.exports = { collection, collectionTwo, collectionThree };

// "mongodb+srv://faithafolabi2007:0yQI9HavI2EqMhyf@cluster0.livikc4.mongodb.net/register"
