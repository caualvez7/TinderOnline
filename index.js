const express = require ("express")
const path = require ("path")

const server = express ();
const PORT = 3000;

server.use(express.static(path.join(__dirname, "View")))

server.get("/", (req, res) =>{
    res.sendFile(path.join(__dirname, "View", "Welcome.html"))
})

server.get("/login", (req, res) =>{
    res.sendFile(path.join(__dirname, "View", "Login.html"))
})

server.get("/Register", (req, res) =>{
    res.sendFile(path.join(__dirname, "View", "Register.html"))
})

server.get("/LikeInterests", (req, res) =>{
    res.sendFile(path.join(__dirname, "View", "LikeInterests.html"))
})

server.listen(PORT, () =>{
    console.log(`O servidor está rodando na porta ${PORT}`)
})
