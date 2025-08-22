"use server";

import { addUser } from "@/database";
import { SignupValues } from "@/utils";
import { redirect } from "next/navigation";

export default async function signup(data: SignupValues) {
  await addUser(data);
  // Generate a token
  // You can do it by yourselves

  return redirect("/account");
}
