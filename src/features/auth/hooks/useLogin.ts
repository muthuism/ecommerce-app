import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { useAppDispatch } from "@/app/hooks";

import { authService } from "../services/authService";
import { loginSuccess } from "../store/authSlice";

import type { LoginRequest } from "../model/auth.types";
import { useNavigate } from "react-router-dom";
export const useLogin = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  return useMutation({
    mutationFn: (request: LoginRequest) => authService.login(request),

    onSuccess: (response) => {
      dispatch(
        loginSuccess({
          user: response.user,
          token: response.token,
        }),
      );

      toast.success("Login Successful");
      navigate("/");
    },

    onError: () => {
      toast.error("Invalid email or password");
    },
  });
};
