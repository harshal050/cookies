import { NextFunction, Request ,Response} from "express";
import { verify } from "jsonwebtoken";
const JWTSECRET = "ijbdsjfgsu"

export function auth(req:Request,res:Response,next:NextFunction){
    try{
        let token:string = req?.cookies?.token || "";
        if(token){
            // console.log("token "+token)
            const isValid:any = verify(token,JWTSECRET);
            // console.log("isValid "+isValid)
            if(isValid?.id){
                next();
            }else{
                res.status(404).json({success:false});
            }
        }else{
            res.status(404).json({success:false});
        }
    }catch(err){
        res.status(404).json({success:false});
    }
    // console.log("token "+token)
    // next();
}