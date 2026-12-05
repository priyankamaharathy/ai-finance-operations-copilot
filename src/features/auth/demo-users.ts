import type { DemoUser } from "./types";

export const demoUsers: DemoUser[] = [
  {
    id: "user_admin",
    name: "Alex Morgan",
    email: "admin@financecopilot.dev",
    role: "admin",
    passwordEnv: "DEMO_ADMIN_PASSWORD",
  },
  {
    id: "user_manager",
    name: "Sarah Chen",
    email: "manager@financecopilot.dev",
    role: "finance_manager",
    passwordEnv: "DEMO_MANAGER_PASSWORD",
  },
  {
    id: "user_analyst",
    name: "Jordan Lee",
    email: "analyst@financecopilot.dev",
    role: "analyst",
    passwordEnv: "DEMO_ANALYST_PASSWORD",
  },
];