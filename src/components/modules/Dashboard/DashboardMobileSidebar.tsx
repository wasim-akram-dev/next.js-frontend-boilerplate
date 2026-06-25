"use client";

import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SheetTitle } from "@/components/ui/sheet";

import { cn } from "@/lib/utils";
import { NavSection } from "@/types/dashboard.interface";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IUser } from "@/types/user.interface";
import LogoutButton from "@/components/shared/LogoutButton";
import { getIconComponent } from "@/utils/icon-mapper";

interface DashboardMobileSidebarContentProps {
  userInfo: IUser;
  navItems: NavSection[];
  dashboardHome: string;
}

const DashboardMobileSidebar = ({
  userInfo,
  navItems,
  dashboardHome,
}: DashboardMobileSidebarContentProps) => {
  const pathname = usePathname();
  return (
    <div className="flex h-full flex-col">
      {/* Logo */}
      <div className="flex items-center px-3 py-4">
        <Link href={"/"} className="flex items-center gap-3">
          {/* <Image src={Logo} alt="asset organize" width={40} height={40} /> */}
          <div className="flex flex-col leading-tight">
            <h3 className="text-lg font-semibold text-black">SparkConnect</h3>
            <p className="text-xs text-[#6B7280]">Admin Panel</p>
          </div>
        </Link>
      </div>
      <SheetTitle className="sr-only">Navigation Menu</SheetTitle>

      {/* Navigation */}
      <ScrollArea className="flex-1 px-3 py-4">
        <nav className="space-y-2">
          {navItems.map((section, sectionIdx) => (
            <div key={sectionIdx}>
              <div className="space-y-1">
                {section.items.map((item) => {
                  const isActive = pathname === item.href;
                  const Icon = getIconComponent(item.icon);
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 rounded-full px-3 py-3 text-base font-medium transition-all",
                        isActive
                          ? "bg-[#8B3FFF] text-[#FFFFFF] font-semibold"
                          : "text-[#364153] font-medium hover:bg-accent hover:text-accent-foreground",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="flex-1">{item.title}</span>
                      {item.badge && (
                        <Badge variant={isActive ? "secondary" : "default"}>
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  );
                })}
              </div>
              {/* {sectionIdx < navItems.length - 1 && (
                <Separator className="my-4" />
              )} */}
            </div>
          ))}
        </nav>
      </ScrollArea>

      {/* User Info at Bottom */}
      <div className="border-t border-[#E5D9FF] p-4">
        <LogoutButton />
      </div>
    </div>
  );
};

export default DashboardMobileSidebar;
