import { z } from "zod";

export const checkoutSchema = z.object({
  name: z.string().min(3),

  email: z.email(),

  phone: z.string().min(10),

  address: z.string().min(5),

  city: z.string().min(2),

  state: z.string().min(2),

  pincode: z.string().min(6),
});
