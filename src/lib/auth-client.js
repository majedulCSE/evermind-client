import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

// same origin as this Next.js app, so no baseURL is needed
export const authClient = createAuthClient({ plugins: [jwtClient()] });
