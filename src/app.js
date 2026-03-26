const express = require('express');

const app = express();


// with route
app.use("/test", (req, res)=>{
    res.send("from the test route")
})
// request handler
app.use((req, res)=>{
    res.send("hello from server")
})

app.listen(3000, ()=>{
    console.log("server is successfully listening on port no 3000......")
})