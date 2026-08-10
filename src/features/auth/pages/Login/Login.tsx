import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useLogin } from "../../hooks/useLogin";

import { loginSchema } from "../../model/auth.schema";
import type { LoginRequest } from "../../model/auth.types";

const Login = () => {
  const loginMutation = useLogin();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginRequest>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = (data: LoginRequest) => {
    loginMutation.mutate(data);
  };

  return (
    <div className="container-wrapper">
      <h1 className="page-title mb-6">Login</h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <input {...register("email")} placeholder="Email" className="input" />

        <p className="text-red-500">{errors.email?.message}</p>

        <input
          type="password"
          {...register("password")}
          placeholder="Password"
          className="input"
        />

        <p className="text-red-500">{errors.password?.message}</p>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loginMutation.isPending}
        >
          {loginMutation.isPending ? "Logging In..." : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;
