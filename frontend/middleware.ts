// import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

// async function Auth(){
//     const cookiestore = await cookies();
//     const token = cookiestore.get('token')
//     console.log("token "+token);
//     return token
// }

export function middleware(req:NextRequest){
    // const auth = await Auth();
    NextResponse.next();
}

// export const config = {
//     matcher: '/user'
// }