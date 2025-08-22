import { SignupScreen } from "@/screens";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Signup - Internship",
  description: "This is the signup page of our internship nextjs app",
};

const SignupPage = () => {
  return <SignupScreen />;
};

export default SignupPage;
