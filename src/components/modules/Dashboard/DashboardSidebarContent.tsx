"use client";
import { Badge } from "@/components/ui/badge";
import { getIconComponent } from "@/utils/icon-mapper";
import { cn } from "@/lib/utils";
import { NavSection } from "@/types/dashboard.interface";
import { ScrollArea } from "@radix-ui/react-scroll-area";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import LogoutButton from "@/components/shared/LogoutButton";
import { IUser } from "@/types/user.interface";

interface DashboardSidebarContentProps {
  userInfo: IUser;
  navItems: NavSection[];
  dashboardHome: string;
}

const DashboardSidebarContent = ({
  userInfo,
  navItems,
  dashboardHome,
}: DashboardSidebarContentProps) => {
  const pathname = usePathname();
  return (
    <div className="hidden lg:flex h-full w-64 flex-col border-r border-[#E5D9FF] bg-card">
      {/* Logo/Brand */}
      <div className="flex items-center px-6 py-4">
        <Link href={"/"} className="flex items-center gap-3">
          {/* <Image src={Logo} alt="asset organize" width={40} height={40} /> */}
          <div className="flex flex-col leading-tight">
            <h3 className="text-xl font-semibold text-black">SparkConnect</h3>
            <p className="text-xs text-[#6B7280]">Admin Panel</p>
          </div>
        </Link>
      </div>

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
                        "flex items-center gap-3 rounded-full px-3 py-4 text-base font-medium transition-all",
                        isActive
                          ? "bg-[#8B3FFF] text-[#FFFFFF] font-semibold"
                          : "text-[#6B7280] font-medium hover:bg-accent hover:text-accent-foreground",
                      )}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="flex-1">{item.title}</span>
                      {item.badge && (
                        <Badge
                          variant={isActive ? "secondary" : "default"}
                          className="ml-auto"
                        >
                          {item.badge}
                        </Badge>
                      )}
                    </Link>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>
      </ScrollArea>

      {/* Logout Button at Bottom */}
      <div className="border-t border-[#E5D9FF] p-4">
        <LogoutButton />
      </div>
    </div>
  );
};

export default DashboardSidebarContent;
