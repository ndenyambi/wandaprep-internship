"use client";

import { signup } from "@/actions";
import { Button, TextInput } from "@/components";
import { signupSchema, type SignupValues } from "@/utils";
import { zodResolver } from "@hookform/resolvers/zod";
import React from "react";
import { useForm } from "react-hook-form";

const SignupScreen = () => {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<SignupValues>({
    resolver: zodResolver(signupSchema),
  });

  const onSubmit = async (values: SignupValues) => {
    try {
      await signup(values);
    } catch (error) {
      const errMessage = (error as Error)?.message;
      setError("email", {
        type: "server",
        message: errMessage,
      });
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen flex flex-col justify-center items-center">
      <div className="bg-white shadow-md rounded-md text-black w-full p-5">
        <h1 className="capitalize text-center mb-2 text-4xl font-semibold">
          Sign Up
        </h1>
        <p className="text-center">Create your accoun to begin</p>

        <form className="mt-5 space-y-4" onSubmit={handleSubmit(onSubmit)}>
          <TextInput
            label="Full Name"
            placeholder="Enter Name"
            {...register("name")}
            error={errors.name?.message}
          />
          <TextInput
            label="Email Address"
            placeholder="Enter Email"
            {...register("email")}
            error={errors.email?.message}
          />
          <TextInput
            label="Password"
            placeholder="Enter Password"
            type="password"
            {...register("password")}
            error={errors.password?.message}
          />

          <Button text="Sign Up" className="mt-7" isLoading={isSubmitting} />
        </form>
      </div>
    </div>
  );
};

export default SignupScreen;
