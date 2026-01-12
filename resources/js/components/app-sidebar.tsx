import {
    Sidebar,
    SidebarHeader,
    SidebarContent,
    SidebarFooter,
    SidebarMenu,
    SidebarMenuItem,
    SidebarMenuButton,
} from '@/components/ui/sidebar'
import { ChevronDown } from 'lucide-react'
import { Link, usePage } from '@inertiajs/react'
import { useState } from 'react'
import { sidebarMenu } from '@/config/sidebar-menu'
import AppLogo from './app-logo'
import { NavUser } from '@/components/nav-user'
import { cn } from '@/lib/utils'

export function AppSidebar() {
    const { url } = usePage()
    const initialOpenState = sidebarMenu.reduce((acc, section) => {
        acc[section.title] = true; // set all sections open by default
        return acc;
        }, {} as Record<string, boolean>);

        const [open, setOpen] = useState(initialOpenState);


    const toggle = (key: string) =>
        setOpen((prev) => ({ ...prev, [key]: !prev[key] }))

    return (
        <Sidebar variant="inset" collapsible="icon">
            {/* ================= HEADER ================= */}
            <SidebarHeader className="border-b px-3 py-2">
                <SidebarMenu>
                    <SidebarMenuItem>
                        <SidebarMenuButton size="lg">
                            <img src="../StatusLogo.png" alt="" className='w-10 h-7' />
                            <div className="ml-2">
                                <div className="text-sm font-semibold">
                                    Fixed Assets
                                </div>
                                <div className="text-xs text-muted-foreground">
                                    Management
                                </div>
                            </div>
                        </SidebarMenuButton>
                    </SidebarMenuItem>
                </SidebarMenu>
            </SidebarHeader>

            {/* ================= CONTENT ================= */}
            <SidebarContent className="px-2 py-2">
                {sidebarMenu.map((section) => {
                    const SectionIcon = section.icon
                    const sectionOpen = open[section.title]

                    return (
                        <div key={section.title} className="mb-4">
                            {/* Section Label */}
                            <div className="px-3 pb-1 text-xs font-medium text-muted-foreground">
                                {section.title}
                            </div>

                            <SidebarMenu>
                                <SidebarMenuItem>
                                    <SidebarMenuButton
                                        onClick={() =>
                                            toggle(section.title)
                                        }
                                        className="group"
                                    >
                                        <SectionIcon className="h-4 w-4 text-muted-foreground" />
                                        <span className="font-medium">
                                            {section.children?.[0]?.title ??
                                                section.title}
                                        </span>

                                        <ChevronDown
                                            className={cn(
                                                'ml-auto h-4 w-4 transition-transform duration-200 text-muted-foreground',
                                                sectionOpen && 'rotate-180'
                                            )}
                                        />
                                    </SidebarMenuButton>

                                    {/* Smooth collapse */}
                                    <div
                                        className={cn(
                                            'ml-6 border-l border-gray-200 dark:border-gray-800 pl-3 overflow-hidden transition-all duration-300',
                                            sectionOpen
                                                ? 'max-h-[500px] opacity-100'
                                                : 'max-h-0 opacity-0'
                                        )}
                                    >
                                        <div className="space-y-1 py-1">
                                            {section.children?.[0]?.children?.map(
                                                (item) => {
                                                    const ItemIcon =
                                                        item.icon
                                                    const active = 
                                                        item.href && url.startsWith(item.href)
                                                    return (
                                                        <SidebarMenuButton
                                                            key={item.title}
                                                            asChild
                                                            size="lg"
                                                            className={cn(
                                                                'h-8 justify-start gap-2 rounded-md px-2',
                                                                active
                                                                    ? 'bg-primary font-medium text-primary-foreground hover:bg-primary/90 hover:text-primary-foreground'
                                                                    : 'text-secondary-foreground/80 hover:text-accent-foreground hover:bg-secondary/35  dark:hover:bg-secondary/90'
                                                            )}
                                                        >
                                                            <Link
                                                                href={
                                                                    item.href!
                                                                }
                                                            >
                                                                <ItemIcon className="h-3.5 w-3.5" />
                                                                <span className="text-sm">
                                                                    {
                                                                        item.title
                                                                    }
                                                                </span>
                                                            </Link>
                                                        </SidebarMenuButton>
                                                    )
                                                }
                                            )}
                                        </div>
                                    </div>
                                </SidebarMenuItem>
                            </SidebarMenu>
                        </div>
                    )
                })}
            </SidebarContent>

            {/* ================= FOOTER ================= */}
            <SidebarFooter className="border-t p-2">
                <NavUser />
            </SidebarFooter>
        </Sidebar>
    )
}
