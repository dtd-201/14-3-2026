import { z } from "zod";

const RegisterSchema = z.object({
  name: z.string().min(1, "Name ko duoc de trong"),

  email: z.email("Email không hợp lệ"),

  password: z.string().min(6, "Password phải >= 6 ký tự"),
});

export default RegisterSchema;
