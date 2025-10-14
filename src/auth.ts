    import {NextAuthOptions} from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import { json } from 'zod';
import email from './../node_modules/next-auth/core/lib/email/signin.d';
import { error } from 'console';
import { jwtDecode } from "jwt-decode";


export const authOptions : NextAuthOptions = {

    pages:
    { signIn:"/login"},

    providers: [
    Credentials({
        name : "Credentials",
        credentials:{
            email : {},
            password : {} ,
        },
        authorize : async (Credentials)=>{

            let response = await fetch(`${process.env.API}/auth/signin`,{
                method : "POST",
                body: JSON.stringify({
                    email:Credentials?.email,
                    password :Credentials?.password,
                }),
                headers:{'content-type':'application/json'},
            });
                let payload = await response.json();
                if (payload.message === "success"){

                    const decodedToken : {id : string}= jwtDecode(payload.token);

                    return {
                        id: decodedToken.id,
                        user:payload.user,
                        token :payload.token,
                    };
                } else{
                    throw new Error( payload.message || "wrong credential")
                }
        },
    })


],

callbacks :{
    async jwt({ token, user }) {
        if(user){
            token.User = user?.user ;
           token.token = user?.token ;
        }
      return token;
    },
    async session({ session,token }) {

        session.user = token.user ;
      return session
    },


}

}
