import { betterAuth } from "better-auth";
import { MongoClient } from "mongodb";
import { mongodbAdapter } from "better-auth/adapters/mongodb";
import { jwt } from "better-auth/plugins";

// Better Auth manages its own collections (user, session, account, jwks) —
// separate from the Express backend's app-data collections (campaigns,
// contributions, etc.), even though they can live in the same cluster.
const client = new MongoClient(process.env.MONGODB_URI);
const db = client.db(process.env.DB_NAME || "crowdfundingDB");

export const auth = betterAuth({
  baseURL: process.env.BETTER_AUTH_URL,
  secret: process.env.BETTER_AUTH_SECRET,

  database: mongodbAdapter(db, { client }),

  emailAndPassword: {
    enabled: true,
    minPasswordLength: 6,
  },

  socialProviders: {
    google: {
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    },
  },

  plugins: [
    jwt({
      jwt: {
        // Must match BETTER_AUTH_ISSUER / BETTER_AUTH_AUDIENCE in the
        // Express backend's .env (they default to BETTER_AUTH_URL there).
        issuer: process.env.BETTER_AUTH_URL,
        audience: process.env.BETTER_AUTH_URL,
        expirationTime: "1h",
        // The Express backend identifies users by email everywhere, so
        // the JWT "sub" claim must be the user's email.
        getSubject: (session) => session.user.email,
      },
    }),
  ],
});
