"use server";

import { revalidatePath } from "next/cache";

// Call right after sign in, sign up or sign out (those happen in the browser with Better Auth).
// It makes the browser forget pages it remembered for the old user, so:
//   - after signing in, a protected page really opens (not the old "go to sign-in" answer)
//   - after signing out, protected pages can't be shown from memory
// Safe for anyone to call: it only refreshes pages, every page still checks the user itself.
export async function authChanged() {
  revalidatePath("/", "layout");
}
