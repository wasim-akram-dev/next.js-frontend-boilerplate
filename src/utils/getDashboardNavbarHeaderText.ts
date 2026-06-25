import { usePathname } from "next/navigation";

export const GetDashboardNavbarHeaderText = () => {
  const pathname = usePathname();

  if (pathname === "/admin/dashboard") {
    return "Dashboard";
  } else if (pathname === "/admin/dashboard/users") {
    return "Users";
  } else if (pathname === "/admin/dashboard/subscriptions") {
    return "Subscriptions";
  } else if (pathname === "/admin/dashboard/privacy") {
    return "Privacy Policy";
  } else if (pathname === "/admin/dashboard/terms") {
    return "Terms of Service";
  } else if (pathname === "/admin/dashboard/support") {
    return "Help and Support";
  }
  return "Dashboard";
};
