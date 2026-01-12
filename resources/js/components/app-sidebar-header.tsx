import { SidebarTrigger } from "@/components//ui/sidebar"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Breadcrumbs } from "@/components/breadcrumbs"
import { type BreadcrumbItem } from "@/types"

export function AppSidebarHeader({ breadcrumbs = [] }: { breadcrumbs?: BreadcrumbItem[] }) {
  return (
    <div className="flex items-center justify-between px-4 py-2 border-b dark:border-gray-800">
      {/* Left side: sidebar + breadcrumbs */}
      <div className="flex items-center gap-2">
        <SidebarTrigger />
        <Breadcrumbs breadcrumbs={breadcrumbs} />
      </div>

      {/* Right side: theme toggle */}
      <ThemeToggle />
    </div>
  )
}
