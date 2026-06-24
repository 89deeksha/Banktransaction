const app=require('./app.js')
require('dotenv').config()
const connectDB=require('./Config/db')
connectDB()


app.listen(3000,()=>{
    console.log("server started at port 3000")
})