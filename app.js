const express = require('express')
const app=express()
app.use(express.json())
const studenRouter=require('./routes/school')

app.use('/school',studenRouter)

app.listen(3005, () => {
    console.log("port 3005");
})