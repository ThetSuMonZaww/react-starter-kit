// config/sidebar-menu.ts
import { SidebarItem } from '@/types/sidebar'
import {
    LayoutDashboard,
    Users,
    ShieldCheck,
    Building2,
    Network,
    Tags,
    Boxes,
    Package,
    TrendingDown,
    ArrowLeftRight,
    Settings,
    SquareMenu 
} from 'lucide-react'

export const sidebarMenu: SidebarItem[] = [
    /**
     * ==============================
     * Main
     * ==============================
     */
    {
        title: 'Main',
        icon: LayoutDashboard,
        children: [
            {
                title: 'Overview',
                icon: LayoutDashboard,
                children: [
                    {                       
                        title: 'Dashboard',
                        href: '/dashboard',
                        icon: LayoutDashboard,
                    },
                ],
            },
        ],
    },

    /**
     * ==============================
     * Administration
     * ==============================
     */
    {
        title: 'Administration',
        icon: ShieldCheck,
        children: [
            {
                title: 'User Management',
                icon: Users,
                children: [
                    {
                        title: 'Users',
                        href: '/users',
                        icon: Users,
                    },
                    {
                        title: 'Roles',
                        href: '/roles',
                        icon: ShieldCheck,
                    },
                    {
                        title: 'Branches',
                        href: '/branches',
                        icon: Building2,
                    },
                    {
                        title: 'Departments',
                        href: '/departments',
                        icon: Network,
                    },
                ],
            },
        ],
    },

    /**
     * ==============================
     * Master Data
     * ==============================
     */
    {
        title: 'Master Data',
        icon: Tags,
        children: [
            {
                title: 'Asset Classification',
                icon: Tags,
                children: [
                    {
                        title: 'Categories',
                        href: '/categories',
                        icon: Tags,
                    },
                    {
                        title: 'Groups',
                        href: '/groups',
                        icon: Boxes,
                    },
                    {
                        title: 'Classes',
                        href: '/classes',
                        icon: SquareMenu ,
                    },
                ],
            },
        ],
    },

    /**
     * ==============================
     * Assets
     * ==============================
     */
    {
        title: 'Assets',
        icon: Package,
        children: [
            {
                title: 'Asset Management',
                icon: Package,
                children: [
                    {
                        title: 'Assets Register',
                        href: '/registers',
                        icon: Package,
                    },
                    {
                        title: 'Transfer Assets',
                        href: '/asset-transfers',
                        icon: ArrowLeftRight,
                    },
                ],
            },
        ],
    },

    /**
     * ==============================
     * Depreciation
     * ==============================
     */
    {
        title: 'Depreciation',
        icon: TrendingDown,
        children: [
            {
                title: 'Depreciation Reports',
                icon: TrendingDown,
                children: [
                    {
                        title: 'Yearly Depreciation',
                        href: '/depreciations/yearly',
                        icon: TrendingDown,
                    },
                ],
            },
        ],
    },

    /**
     * ==============================
     * System
     * ==============================
     */
    {
        title: 'System',
        icon: Settings,
        children: [
            {
                title: 'Configuration',
                icon: Settings,
                children: [
                    {
                        title: 'Settings',
                        href: '/settings',
                        icon: Settings,
                    },
                ],
            },
        ],
    },
]
