require('dotenv').config()

const express = require('express')
// iska matlab humne jo express dependency install ki hai usko use krne ke lie ek naya object bana lia express

const app = express()
// now us express ko use krte hue ek naya var bana lia app jo ki ek lib type maanlo jaise math

// const port = 3000
// computer has many ports jinke through server listen krta hai 

app.get('/', (req, res) => {   // '/' means home route or index page , req-> request and res-> response
  res.send('Hello World!')
})


app.get('/twitter', (req, res) => {
    res.send("shreyanshdotcom")
})

app.get('/login', (req, res)=>{
    res.send('<h1>MY SERVER</h1>')
})

app.get('/youtube', (req,res)=>{
    res.send("<h2>Fake youtube</h2>")
})

app.listen(process.env.PORT, () => {
  console.log(`Example app listening on port ${process.env.PORT}`)
})