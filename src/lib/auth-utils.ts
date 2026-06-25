export type UserRole = "USER" | "ADMIN" | "GUEST";

export const getDefaultDashboardRoute = (role: UserRole): string => {
  if (role === "ADMIN") {
    return "/admin/dashboard";
  }
  // if (role === "USER") {
  //   return "/user/dashboard";
  // }

  return "/";
};
