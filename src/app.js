const express = require('express');

const app = express();

// multiple request handler
app.use("/handler", 
    (req, res, next) =>{
        res.send("1st handler called")
        // next()
    },
    (req, res) =>{
        res.send("2nd handler called")
    }
)


// HTTP GET
app.get("/user", (req, res)=> {
    // '/user?something' => req.query
    // '/user/:id' => req.params
    res.send({firstname: 'Karthi', lastname: 'S'})
})

// HTTP Post
app.post("/user", (req, res)=> {
    console.log(req.body);
    // saving data to DB
    res.send("Data saved successfully")
    
})

// routes
// '/abc' - ab?c - b is optional, localhost:3000/ac works
// ab+c - ab*cd - we can add n number of letters after b  - /abbsskdsjhdshdjsc
// a(bc)?d - bc is optional



// with route
app.use("/test", (req, res)=>{
    res.send("from the test route")
})

// request handler
app.use((req, res)=>{
    res.send("hello from server")
})

// wildcard route should always written at the end
app.use("/", (req, res) => {
    res.send("wildcard route, it will match will all the path")
})


app.listen(3000, ()=>{
    console.log("server is successfully listening on port no 3000......")
})