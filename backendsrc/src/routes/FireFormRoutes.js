

import express from "express";
import { CreateFireformData,GetFireFormData } from "../controllers/Fireformcontroller.js";



export const FireFormRouter =express.Router();

FireFormRouter.get("/fireform",GetFireFormData);
FireFormRouter.post("/fireform",CreateFireformData);

// FireFormRouter.delete("/deleteuser",deleteUser)
// FireFormRouter.put("/updateuser",updateUser)
