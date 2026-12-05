export type UserRole = "admin" | "finance_manager" | "analyst";

export interface DemoUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  passwordEnv: string;
}