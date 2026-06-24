const mongoose=require('mongoose')

function connectDB(){
    mongoose.connect(process.env.MONGO_URI)
    .then(()=>{
        console.log('server is connected to db')
    })
    .catch((err)=>{
        console.log('error while connecting to db',err)
    })

}
module.exports=connectDB