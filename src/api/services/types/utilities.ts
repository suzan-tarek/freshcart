// import { decode } from "next-auth/jwt";
// import { cookies } from 'next/headers';

// export async function getMyToken(){


//      const cookie =await cookies()
//  const myToken =  cookie.get("next-auth.session-token")?.value
//  const decodedToken = decode({token : myToken,secret :process.env.NEXTAUTH_SECRET! })
//  console.log("my Tokennnn",myToken);
//  console.log("decodecTokennnn",decodedToken);
//   const token =decodedToken?.accessToken
// return token}

import { getServerSession } from "next-auth";
import { authOptions } from "@/next-auth/authOptions";
import { cookies } from "next/headers";
import { decode } from "next-auth/jwt";

export async function getMyToken() {
  // const session = await getServerSession(authOptions);
  // console.log("full session:", JSON.stringify(session, null, 2));
  // return session?.user?.accessToken || null;
 
    const encryptToken = (await cookies()).get('next-auth.session-token')?.value
    const accessToken = await decode({
        token: encryptToken,
        secret: process.env.NEXTAUTH_SECRET!
    })
   
    return accessToken?.accessToken

}






