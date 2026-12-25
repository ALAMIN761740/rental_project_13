import { asyncHandler } from "../utils/asyncHandler.js";
import { registerUser, loginUser } from "./auth.service.js";

export const register = asyncHandler(async (req, res) => {
    res.status(201).json({ 
        success: true,
        data : await registerUser(req.body) 
    });
});


export const login = asyncHandler(async (req, res) => {
    res.status(200).json({
        success: true,
        data: await loginUser(req.body)
    });
});

// export { register };      