const express = require("express")
const app = express()
const cors = require("cors")

//App is able to recieve data in the requests
app.use(express.json())
app.use(cors("*"));

//Port for the application
const PORT = 8080

app.get("/",(req,res)=>{
    res.status(200).json({"message" : "Hi I am redirected Server1"});
})

app.listen(PORT, (req,res)=>{
    console.log(`Server started at Port ${PORT}`);
})