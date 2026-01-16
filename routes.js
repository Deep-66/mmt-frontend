const express = require("express");
const route = new express.Router()

const {
  registerUserController,
  loginUserController
} = require("../backend/controller/userController");

route.post("/user/register", registerUserController);
route.post("/user/login", loginUserController);

module.exports = route;