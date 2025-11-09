import { betterAuth } from "better-auth";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { getNativeClient } from "./db";


export async function createAuthClient() {
    const client = await getNativeClient();
    const db = client.db();
    const auth = betterAuth({
        database: mongodbAdapter(db),
        socialProviders: {
            google: {
                clientId: process.env.GOOGLE_CLIENT_ID || '',
                clientSecret: process.env.GOOGLE_CLIENT_SECRET || ''
            },
            github: {
                clientId: process.env.GITHUB_CLIENT_ID as string,
                clientSecret: process.env.GITHUB_CLIENT_SECRET as string
            },
            // facebook: {
            //     clientId: process.env.FACEBOOK_CLIENT_ID || '',
            //     clientSecret: process.env.FACEBOOK_CLIENT_SECRET || ''
            // }
        },
        databaseHooks: {
            user: {
                create: {
                    before: async ({ user }) => {
                        console.log("Before New user created:", user);
                    },
                    after: async ({ user }) => {
                        console.log("After New user created:", user);
                    }
                }
            }
        }
    })
    return auth;
}
