import mongoose from "mongoose";

const userSchema= new mongoose.Schema(
    {
        name:{
            type: String,
            require:true,
        },
        email:{
            type:String,
            require:true,
            unique:true,
        },
        age:{
            type:Number,
            require:true,
        }
    },
   {timeseries: true}
);

const User=mongoose.model("user",userSchema);

export default User;