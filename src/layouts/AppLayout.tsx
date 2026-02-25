import { Outlet, Link, useLocation } from "react-router-dom"
import { BatteryWarning, Bot, Cpu, FolderGit2, Grip, Link2, ListTodo } from "lucide-react"

import {
    Sidebar,
    SidebarContent,
    SidebarFooter,
    SidebarGroup,
    SidebarGroupContent,
    SidebarGroupLabel,
    SidebarHeader,
    SidebarMenu,
    SidebarMenuButton,
    SidebarMenuItem,
    SidebarProvider,
    SidebarTrigger,
} from "@/components/ui/sidebar"

import type { Session } from "@supabase/supabase-js"

const items = [
    { title: "Dashboard", url: "/", icon: Grip },
    { title: "Hosts", url: "/hosts", icon: Cpu },
    { title: "Projects", url: "/projects", icon: FolderGit2 },
    { title: "Agents", url: "/agents", icon: Bot },
    { title: "Tasks", url: "/tasks", icon: ListTodo },
    { title: "Integrations", url: "/integrations", icon: Link2 },
]

export default function AppLayout({ session }: { session: Session }) {
    const location = useLocation()

    return (
        <SidebarProvider>
            <Sidebar>
                <SidebarHeader className="mt-2 pl-4">
                    <div className="flex items-center space-x-2 font-bold text-xl">
                        <BatteryWarning className="h-6 w-6" />
                        <span>OpenClaw Panel</span>
                    </div>
                </SidebarHeader>
                <SidebarContent>
                    <SidebarGroup>
                        <SidebarGroupLabel>Menu</SidebarGroupLabel>
                        <SidebarGroupContent>
                            <SidebarMenu>
                                {items.map((item) => (
                                    <SidebarMenuItem key={item.title}>
                                        <SidebarMenuButton asChild isActive={location.pathname === item.url}>
                                            <Link to={item.url}>
                                                <item.icon />
                                                <span>{item.title}</span>
                                            </Link>
                                        </SidebarMenuButton>
                                    </SidebarMenuItem>
                                ))}
                            </SidebarMenu>
                        </SidebarGroupContent>
                    </SidebarGroup>
                </SidebarContent>
                <SidebarFooter>
                    <div className="p-4 flex items-center gap-2 text-sm border-t border-border mt-auto">
                        <div className="flex flex-col flex-1 overflow-hidden">
                            <span className="font-medium truncate">{session.user.email}</span>
                            <span className="text-xs text-muted-foreground">Authenticated via Supabase</span>
                        </div>
                    </div>
                </SidebarFooter>
            </Sidebar>
            <main className="flex-1 overflow-auto bg-background p-6">
                <SidebarTrigger className="mb-4 lg:hidden" />
                <Outlet />
            </main>
        </SidebarProvider>
    )
}
