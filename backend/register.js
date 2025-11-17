// import express
const express = require("express");
const bcrypt = require("bcrypt");
const path = require("path");
const { collection, collectionTwo, collectionThree } = require("../database");
//

const app = express();

// Set up EJS as the view engine
app.set("view engine", "ejs");

// Set the absolute path to your views directory.

app.set("views", path.join(__dirname, "..", "views"));

// Middleware to parse incoming request bodies

app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use(express.static("public"));

app.get("/", (req, res) => {
  res.render("login");
});

app.get("/signup", (req, res) => {
  res.render("signup");
});

app.get("/index", (req, res) => {
  res.render("index");
});

app.get("/register", (req, res) => {
  res.render("reg");
});

app.get("/index/feedback", (req, res) => {
  res.render("feedback");
});

app.get("/success", (req, res) => {
  res.render("success");
});

app.post("/login", async (req, res) => {
  try {
    const check = await collectionTwo.findOne({
      userName: req.body.nameOfUser,
    });

    // 1. Check if the user exists
    if (!check) {
      res.render("login", {
        vmessage: "User name not found. Please try again or sign up.",
        type: "error",
      });
      return;
    }

    // 2. Check if the password matches (TEMPORARILY UNSECURE)
    // IMPORTANT: Since you are not using bcrypt yet, we compare the plain text password.
    // This is NOT secure. See the suggestion below for using bcrypt.
    if (req.body.password === check.password) {
      res.redirect("/index");
    } else {
      res.render("login", {
        umessage: "Wrong password. Please try again.",
        type: "error",
      });
    }
  } catch (error) {
    console.error("Error during login:", error);
    res.status(500).send("An error occurred during login. Please try again.");
    return;
  }
});

app.post("/signup", async (req, res) => {
  const dataTwo = {
    userName: req.body.nameOfUser,
    password: req.body.password,
    passwordConfirm: req.body.passwordConfirm,
  };

  try {
    if (dataTwo.password !== dataTwo.passwordConfirm) {
      res.render("signup", {
        messages:
          "Passwords do not match. Please ensure both passwords are the same.",
        type: "error",
      });
      return;
    }

    const existingUserTwo = await collectionTwo.findOne({
      userName: dataTwo.userName,
    });

    if (existingUserTwo) {
      res.render("signup", {
        message: "User already exists. Please choose a different user name.",
        type: "error",
      });
      return;
    } else {
      const userdataTwo = await collectionTwo.insertMany([dataTwo]);
      console.log(userdataTwo);
      res.redirect("/");
    }
  } catch (error) {
    console.error("Error during registration:", error);

    res.status(500).send("Error during registration. Please try again.");
    return;
  }
});

app.post("/register", async (req, res) => {
  const data = {
    firstName: req.body.nameFirst,
    lastName: req.body.nameLast,
    course: req.body.select,
    age: req.body.age,
    state: req.body.state,
  };

  const userdata = await collection.insertMany([data]);
  console.log(userdata);
  res.redirect("/success");
});

app.post("/index/feedback", async (req, res) => {
  const feedback = {
    firstName: req.body.firstName,
    lastName: req.body.surName,
    email: req.body.email,
    feedback: req.body.textArea,
  };

  const userfeedback = await collectionThree.insertMany([feedback]);
  console.log(userfeedback);
  res.redirect("/index");
});

const port = 5000;

app.listen(port, () => {
  console.log("Server is running at port: " + port);
});

// try {
//   const existingUser = await collection.findOne({
//     firstName: data.firstName,
//     lastName: data.lastName,
//   });

//   if (existingUser) {
//     res.send("User already exists. Please choose a different first name.");
//   } else {
//     const userdata = await collection.insertMany([data]);
//     console.log(userdata);
//     res.redirect("/success");
//   }
// } catch (error) {
//   console.error("Error during registration:", error);

//   res.status(500).send("Error during registration. Please try again.");
// }
