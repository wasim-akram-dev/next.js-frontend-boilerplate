/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { NavSection } from "@/types/dashboard.interface";
import { Menu } from "lucide-react";
import { useEffect, useState } from "react";
import DashboardMobileSidebar from "./DashboardMobileSidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { IUser } from "@/types/user.interface";
// import { useGetNotificationsQuery } from "@/redux/features/notifications/notificationsApi";
import { getInitials } from "@/utils/formatters";

interface DashboardNavbarContentProps {
  userInfo: IUser;
  navItems: NavSection[];
  dashboardHome: string;
}

const DashboardNavbarContent = ({
  userInfo,
  navItems,
  dashboardHome,
}: DashboardNavbarContentProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  // Fetch notifications for unread count
  // const { data } = useGetNotificationsQuery();
  // const unreadCount = (data?.data ?? []).filter((n: any) => !n.read).length;

  useEffect(() => {
    const checkSmallerScreen = () => setIsMobile(window.innerWidth < 1024);
    checkSmallerScreen();
    window.addEventListener("resize", checkSmallerScreen);
    return () => window.removeEventListener("resize", checkSmallerScreen);
  }, []);

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5D9FF] bg-background/95 backdrop-blur">
      <div className="flex h-18 items-center justify-between gap-4 px-4 md:px-6 lg:px-8">
        <Sheet open={isMobile && isOpen} onOpenChange={setIsOpen}>
          <SheetTrigger asChild className="lg:hidden">
            <Button variant="outline" size="icon">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="w-64 p-0">
            <DashboardMobileSidebar
              userInfo={userInfo}
              navItems={navItems || []}
              dashboardHome={dashboardHome || ""}
            />
          </SheetContent>
        </Sheet>

        {/* Search Bar */}
        {/* <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input type="search" placeholder="Search..." className="pl-9" />
          </div>
        </div> */}

        <div>
          <h3 className="text-[#101828] font-semibold text-sm sm:text-base md:text-2xl">
            {/* <GetDashboardNavbarHeaderText /> */}
          </h3>
        </div>

        <div className="flex items-center gap-10">
          {/* Notifications Bell with dynamic unread badge */}
          {/* <Link href="/admin/dashboard/notifications">
            <Button variant="outline" size="icon" className="relative">
              <Bell className="h-5 w-5" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-medium">
                  {unreadCount > 9 ? "9+" : unreadCount}
                </span>
              )}
            </Button>
          </Link> */}

          <div className="flex items-center gap-2 md:gap-3">
            <div className="text-right">
              <p className="text-[12px] md:text-xs lg:text-base text-black font-medium">
                {userInfo?.name}
              </p>
              <p className="text-[#6B7280] text-[12px] md:text-sm">
                {userInfo?.email}
              </p>
            </div>
            <Avatar size="lg">
              <AvatarImage src={userInfo?.profileImage} />
              <AvatarFallback>{getInitials(userInfo?.name)}</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </header>
  );
};

export default DashboardNavbarContent;
