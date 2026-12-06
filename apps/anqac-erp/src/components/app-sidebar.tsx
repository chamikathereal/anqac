import * as React from "react"
import {
  BadgeCheckIcon,
  Building2Icon,
  CircleHelpIcon,
  ClipboardCheckIcon,
  FileBadgeIcon,
  GraduationCapIcon,
  InboxIcon,
  LayoutDashboardIcon,
  ReceiptIcon,
  RulerIcon,
  SearchIcon,
  TagsIcon,
  UserCogIcon,
} from "lucide-react"

import { NavDocuments } from "@/components/nav-documents"
import { NavMain } from "@/components/nav-main"
import { NavSecondary } from "@/components/nav-secondary"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"

// Placeholder navigation until routing and auth are wired up.
const data = {
  user: {
    name: "ANQAC Admin",
    email: "admin@example.com",
    avatar: "",
  },
  navMain: [
    { title: "Dashboard", url: "#", icon: <LayoutDashboardIcon /> },
    { title: "Registration Requests", url: "#", icon: <InboxIcon /> },
    { title: "Institutes", url: "#", icon: <Building2Icon /> },
    { title: "Students", url: "#", icon: <GraduationCapIcon /> },
    { title: "Marks & Results", url: "#", icon: <ClipboardCheckIcon /> },
    { title: "Billing & Payments", url: "#", icon: <ReceiptIcon /> },
    { title: "Documents", url: "#", icon: <FileBadgeIcon /> },
  ],
  globalSettings: [
    { name: "Pricing Templates", url: "#", icon: <TagsIcon /> },
    { name: "Grading Scales", url: "#", icon: <RulerIcon /> },
    { name: "Staff Users", url: "#", icon: <UserCogIcon /> },
  ],
  navSecondary: [
    { title: "Search", url: "#", icon: <SearchIcon /> },
    { title: "Get Help", url: "#", icon: <CircleHelpIcon /> },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar collapsible="offcanvas" {...props}>
      <SidebarHeader>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton
              className="data-[slot=sidebar-menu-button]:p-1.5!"
              render={<a href="#" />}
            >
              <BadgeCheckIcon className="size-5!" />
              <span className="text-base font-semibold">ANQAC Admin ERP</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarHeader>
      <SidebarContent>
        <NavMain items={data.navMain} />
        <NavDocuments label="Global Settings" items={data.globalSettings} />
        <NavSecondary items={data.navSecondary} className="mt-auto" />
      </SidebarContent>
      <SidebarFooter>
        <NavUser user={data.user} />
      </SidebarFooter>
    </Sidebar>
  )
}
