import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";

import { authService } from "../services/authService";

import type { RegisterRequest } from "../model/auth.types";

export const useRegister = () => {
  return useMutation({
    mutationFn: (request: RegisterRequest) => authService.register(request),

    onSuccess: () => {
      toast.success("Registration Successful");
    },

    onError: () => {
      toast.error("Registration Failed");
    },
  });
};
