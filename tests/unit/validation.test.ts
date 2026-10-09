import { registerSchema, loginSchema, forgotPasswordSchema, resetPasswordSchema } from "../../src/lib/validations/auth";

console.log("=== UNIT TEST: AUTH ZOD SCHEMAS ===");

// 1. Validasi Register
const validReg = registerSchema.safeParse({
  name: "Budi Santoso",
  email: "budi@example.com",
  password: "PasswordKuat123!",
});
if (!validReg.success) throw new Error("Valid registration failed unexpectedly");

const invalidEmailReg = registerSchema.safeParse({
  name: "Budi Santoso",
  email: "invalid-email-format",
  password: "PasswordKuat123!",
});
if (invalidEmailReg.success) throw new Error("Invalid email was accepted");

const weakPassReg = registerSchema.safeParse({
  name: "Budi",
  email: "budi@example.com",
  password: "short",
});
if (weakPassReg.success) throw new Error("Weak password was accepted");

// 2. Validasi Login
const validLogin = loginSchema.safeParse({
  email: "budi@example.com",
  password: "PasswordKuat123!",
});
if (!validLogin.success) throw new Error("Valid login failed");

const invalidLogin = loginSchema.safeParse({
  email: "notanemail",
  password: "",
});
if (invalidLogin.success) throw new Error("Invalid login was accepted");

console.log("✅ ALL AUTH VALIDATION TESTS PASSED!");
