import { UserRole } from "@/lib/auth-utils";

export interface IUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  profileImage?: string;
  status?: boolean;
}
