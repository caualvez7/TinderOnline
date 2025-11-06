const express = require ("express");
const path = require ("path");
import { fileURLToPath } from "url";

const server = express();
const PORT = 3000;

const __filename = fileURLToPath (import.meta.url);
const __dirname = path.dirname (__filename);

app.use(express.static(path.join(__dirname, "View")));

server.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, "View", "Welcome.html"))
})

server.get('/register', (req, res) =>{
    res.sendFile(path.join(__dirname, "View", "Register.html"))
})

server.get('/login', (req, res) => {
    res.sendFile(path.join(__dirname, "View", "Login.html"))
})

server.get('/interests', (req, res) =>{
    res.sendFile(path.join(__dirname, "View", "LikeInterests.html"))
})

server.listen(PORT, () =>{
    console.log(`O servidor está rodando na porta: ${PORT}`)
})

