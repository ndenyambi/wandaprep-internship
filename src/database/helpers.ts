import { User } from "@/types";
import { users } from "./store";

export async function addUser(user: User) {
  const existingUser = users.find((u) => u.email === user.email);

  if (existingUser) {
    throw new Error("There is already a user with this email address");
  }

  users.push(user);
  console.log(users);
  return user;
}
