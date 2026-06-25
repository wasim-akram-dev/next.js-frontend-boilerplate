import { NavSection } from "@/types/dashboard.interface";
import { getDefaultDashboardRoute, UserRole } from "./auth-utils";

export const getCommonNavItems = (role: UserRole): NavSection[] => {
  const defaultDashboard = getDefaultDashboardRoute(role);

  return [
    {
      items: [
        {
          title: "Dashboard",
          href: defaultDashboard,
          icon: "LayoutDashboard",
          roles: ["USER", "ADMIN"],
        },
      ],
    },
  ];
};

export const adminNavItems: NavSection[] = [
  {
    // title: "Users Management",
    items: [
      {
        title: "Users",
        href: "/admin/dashboard/users",
        icon: "Users",
        roles: ["ADMIN"],
      },
    ],
  },
  {
    // title: "Subscriptions",
    items: [
      {
        title: "Subscriptions",
        href: "/admin/dashboard/subscriptions",
        icon: "CreditCard",
        roles: ["ADMIN"],
      },
    ],
  },

  {
    items: [
      {
        title: "Privacy Policy",
        href: "/admin/dashboard/privacy",
        icon: "BrickWallShield",
        roles: ["ADMIN"],
      },
    ],
  },

  {
    items: [
      {
        title: "Terms of Service",
        href: "/admin/dashboard/terms",
        icon: "Shield",
        roles: ["ADMIN"],
      },
    ],
  },
  {
    items: [
      {
        title: "Help & Support",
        href: "/admin/dashboard/support",
        icon: "MessageCircleMore",
        roles: ["ADMIN"],
      },
    ],
  },
];

export const getNavItemsByRole = (role: UserRole): NavSection[] => {
  const commonNavItems = getCommonNavItems(role);

  switch (role) {
    case "ADMIN":
      return [...commonNavItems, ...adminNavItems];
    default:
      return [];
  }
};
