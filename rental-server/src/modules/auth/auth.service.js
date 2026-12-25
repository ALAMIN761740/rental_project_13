import User from "./user.model.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

export const registerUser = async (data) => {
    const exists = await User.findOne({ email: data.email });
    if (exists) {
        throw Object.assign(new Error("User already exists"),
        {
            statusCode: 409
        });
    }

    const hashed = await bcrypt.hash(data.password, 10);
    const user = await User.create({
        ...data,
        password: hashed
    });
    return { user : user.toObject(), token: signToken(user._id) };
}


export const loginUser = async ({email, password}) => {
    const user = await User.findOne({ email }).select("+password")
    if (!user || !(await bcrypt.compare(password, user.password))) {
    throw Object.assign(new Error("Invalid email or password"), {
        statusCode: 401
    });
}

    user.password = undefined
    return{user, token: signToken(user._id)};

}


export const signToken = id  =>{
    return jwt.sign(
        {id}, 
        process.env.JWT_SECRET, 
        {expiresIn: process.env.JWT_EXPIRES_IN || "7d"});
}