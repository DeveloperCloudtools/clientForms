import NextAuth from 'next-auth'
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from 'bcryptjs';
import prisma from '../../../../../lib/prisma';

export const authOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
            //username: { label: "Username", type: "text", placeholder: "jsmith" },
            email: { label: "Email", type: "email" },
            password: { label: "Password", type: "password" }
            },
            async authorize(credentials) {
            const user = await prisma.userBO.findFirst({
                where:{
                    email:credentials.email,
                    active:true,
                },
                select:{
                    id:true,
                    name:true,
                    email:true,
                    password:true,
                }
            });
            const passwordCheck = await bcrypt.compare(credentials.password,user.password);
            delete user['password'];
            
            // If no error and we have user data, return it
            if (user && passwordCheck) {
                return user;
            }
            // Return null if user data could not be retrieved
            return null
            }
        })
    ],
    session:{
        strategy:'jwt',
    },
    secret: process.env.AUTH_SECRET,
    // callbacks: {
    //     async jwt({token, user}) {
    //     if (user) {
    //         token.user = user;
    //     }
    //     return token
    //     },
    //     async session({session, token}) {
    //         session.user = token.user;
    //         return session;
    //     }
    // }
}

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };