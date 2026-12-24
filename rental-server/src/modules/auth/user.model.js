import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    fullName :{
        type: String,
        require : true,
        trim: true,
        minLength: 3,
        maxLength: 50
    },
    email :{
        type: String,
        require : true,
        trim: true,
        unique: true,
        lowercase: true
    },
    password :{
        type: String,
        require : true,
        minLength: 6,
        maxLength: 100,
        select : false
    },
    profession :{
        type: String,
        enum : ["student", "teacher", "developer","job seeker","business owner", "other"],
        default : "other"
    },
    institutionOrCompany :{
        type: String,
        trim: true,
        minLength: 3,
        maxLength: 100
    },
    gender:{
        type: String,
        enum : ["male", "female", "other"],
        default : "other"
    },
    budgetMin: { type: Number, min:0, default:0},
    budgetMax: {type: Number, min:0, default:0},
    role:{type: String, enum: ["user", "admin"], default:"user"},
    verified:{
        type: Boolean,
        default:false
    }
},
{timeseries:true}
);

export default mongoose.model("User", userSchema);