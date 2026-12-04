const express = require("express");
const app = express()
const port = process.env.PORT || 3000;
app.use(express.static("frontend"));
app.listen(port,function(){
    console.log ("Server is running on : http://localhost:" +port);
})

var users=[
{
    "id":1,
    "name":"John Doe",
    "gender":"male",
    "image":"john.png"
},
{
    "id":2,
    "name":"Jane Doe",
    "gender":"female",
    "image":"jane.png"
}
]
var nextId=3;
app.get("/api/users",function(req,res){
    return res.status(200).json(users);
})
app.listen(port,function(){
    console.log("Server is running on : http://localhost:" +port)
})


