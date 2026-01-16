// import dotenv file
require("dotenv").config()    //load env file

// import express library
const express = require('express')

// import cors
const cors = require("cors")

// import route
const route = require('./routes')

// import databaseconnection file
require('./db')

// create the server-express()
const server = express()

server.use(cors())
server.use(express.json())

// use routes
server.use( route)

// create PORT
const PORT = process.env.PORT || 4000

server.listen(PORT, () => {
    console.log(`Server running successfully at port ${PORT}`)
})

