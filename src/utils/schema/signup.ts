import z from "zod";

export const signupSchema = z.object({
  name: z
    .string({ error: "The name is required" })
    .min(3, { error: "The name must be at least 3 characters long" }),
  email: z.email({ error: "Provide a valid email address" }),
  password: z
    .string({ error: "The password is required" })
    .min(5, { error: "The password must be at least 5 characters" }),
});

export type SignupValues = z.infer<typeof signupSchema>;
