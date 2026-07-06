const express = require('express');

const app = express();

app.use('/', (req, res, next) => {
    next();
    res.send("wildcard route matches with all path")
})

app.use("/", (err, req, res, next)=> {
    if(err){
        res.status(500).send("Something went wrong, Internal server error")
    }
})


// dynamic routes

app.use('/user/:id/:name?queryparam', (req, res)=> {
    console.log(req.params, req.query);
    res.send("Dynamic route param will be starts after : , query will be ? ")
})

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

app.listen(7777, ()=> {
    console.log("Server is running on port number 7777")
})