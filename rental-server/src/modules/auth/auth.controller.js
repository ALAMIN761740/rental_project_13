import { asyncHandler } from "../utils/asyncHandler.js";
import { registerUser } from "./auth.service.js";

export const register = asyncHandler(async (req, res) => {
    res.status(201).json({ 
        success: true,
        data : await registerUser(req.body) 
    });
});

// export { register };      