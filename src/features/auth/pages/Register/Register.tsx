import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useRegister } from "../../hooks/useRegister";

import { registerSchema } from "../../model/auth.schema";

import type { RegisterRequest } from "../../model/auth.types";

const Register = () => {
  const registerMutation = useRegister();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterRequest>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterRequest) => {
    registerMutation.mutate(data);
  };

  return (
    <div className="container-wrapper">
      <h1 className="page-title mb-6">Register</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input {...register("name")} placeholder="Name" className="input" />

        <p className="text-red-500">{errors.name?.message}</p>

        <input {...register("email")} placeholder="Email" className="input" />

        <p className="text-red-500">{errors.email?.message}</p>

        <input
          type="password"
          {...register("password")}
          placeholder="Password"
          className="input"
        />

        <p className="text-red-500">{errors.password?.message}</p>

        <input
          type="password"
          {...register("confirmPassword")}
          placeholder="Confirm Password"
          className="input"
        />

        <p className="text-red-500">{errors.confirmPassword?.message}</p>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={registerMutation.isPending}
        >
          {registerMutation.isPending ? "Creating Account..." : "Register"}
        </button>
      </form>
    </div>
  );
};

export default Register;
