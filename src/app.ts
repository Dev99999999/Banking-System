require('dotenv').config()
const express = require("express")
const app = express()
const port = process.env.PORT

app.get("/", function(req:any, res: any){
    res.send("Hello")
})

app.listen(port, () => {
    console.log(`app listening on http://localhost:${port}`)
})