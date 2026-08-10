import type { LoginRequest, RegisterRequest, User } from "../model/auth.types";

export const authService = {
  login: async (request: LoginRequest) => {
    return new Promise<{
      user: User;
      token: string;
    }>((resolve) => {
      setTimeout(() => {
        resolve({
          user: {
            id: 1,
            name: "MK",
            email: request.email,
          },

          token: "mock-jwt-token",
        });
      }, 1000);
    });
  },

  register: async (request: RegisterRequest) => {
    return new Promise<User>((resolve) => {
      setTimeout(() => {
        resolve({
          id: 1,
          name: request.name,
          email: request.email,
        });
      }, 1000);
    });
  },

  logout: async () => {
    return Promise.resolve();
  },
};
