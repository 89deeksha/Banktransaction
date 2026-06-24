const mongoose=require('mongoose')
const bcrypt=require('bcrypt')

const userSchema=mongoose.Schema({
    email:{
        type:String,
        required:[true,'email is required'],
        trim:true,
        lowercase:true,
        match:[/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,'invalid email'],
        unique:[true,'email exist already']
    },
    name:{
        type:String,
        required:[true,'name is required for creating an account']
    },
    password:{
        type:String,
        required:[true,"password is required for creating an account"]
    },
    timestamps:true
})

userSchema.pre("save",async function(next){
    if(!this.isModified('password')){
        return next()
    }
    const hash=await bcrypt.hash(this.password,10)
    this.password=hash
    return next()

})