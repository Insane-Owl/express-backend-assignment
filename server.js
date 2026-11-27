const express = require('express')
const app = express()
const router = express.Router()

app.use(express.json())

router.get('/songs', function(req,res){
    const song = {
        title: "Bohemian Rhapsody",
        artist: "Queen",
        popularity: 10,
        releaseDate: new Date(1975, 10, 31),
        genre: ["ballad", "rock"]
    }
    res.json(song)
})

router.post('/songs', function(req,res){
    console.log(req.body)
    res.sendStatus(201)
})

app.use("/api", router)

app.listen(3000)