import { betterAuth } from "better-auth";
import { mongodbAdapter } from "@better-auth/mongo-adapter";
import { jwt } from "better-auth/plugins";
import { client, db } from "./db";

// Our site's address. JWTs say "made by / made for" this address,
// and estate-server checks both before trusting a token.
const siteUrl = process.env.BETTER_AUTH_URL || "http://localhost:3000";

export const auth = betterAuth({
  database: mongodbAdapter(db, {
    client,
  }),
  emailAndPassword: {
    enabled: true,
  },
  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_SECRET as string,
    },
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "customer",
        // Users cannot set their own role at sign-up; change it only on the server.
        input: false,
      },
    },
  },
  plugins: [
    // JWTs for estate-server (Express API).
    // GET /api/auth/token -> a short-lived token for the signed-in user
    // GET /api/auth/jwks  -> public keys the server uses to check tokens (keys are saved in the "jwks" collection)
    jwt({
      jwt: {
        issuer: siteUrl,
        audience: siteUrl,
        expirationTime: "15m",
        // What the API can read from the token (never put secrets here: anyone can decode a JWT)
        definePayload: ({ user }) => ({
          id: user.id,
          name: user.name,
          email: user.email,
          role: user.role || "customer",
        }),
      },
    }),
  ],
});
