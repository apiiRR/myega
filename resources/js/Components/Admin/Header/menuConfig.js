// import helper
import hasAnyPermission from '@/Utils/Permission';

// import icons
import {
    FileText,
    MailPlus,
    Inbox,
    CheckSquare,
    Users,
    UserStar,
    UserCog,
    Settings,
    Key,
    Database,
    Shield,
    PencilLine,
    LibraryBig,
} from "lucide-react";

// Menu items dengan permission check
export const menuItems = [
    {
        name: "Master",
        icon: Database,
        permissions: ['letter-templates.index', 'residents.index'],
        dropdown: [
            { 
                name: "Master Surat", 
                href: "/letter-templates",
                icon: FileText,
                description: "Kelola jenis-jenis surat",
                permissions: ['letter-templates.index']
            },
            {
                name: "Directorates",
                href: "/directorates",
                icon: UserStar,
                description: "Pengaturan direktorat",
                permissions: ['directorates.index'],
            },
            {
                name: "Divisions",
                href: "/divisions",
                icon: Users,
                description: "Pengaturan divisi",
                permissions: ['divisions.index'],
            },
        ],
    },
        {
        name: "Buat",
        icon: PencilLine,
        permissions: [],
        dropdown: [
            { 
                name: "Surat Masuk", 
                href: "/letters",
                icon: Inbox,
                description: "Input surat dari external",
                permissions: ['letters.index']
            },
            { 
                name: "Buat Dari Template", 
                href: "/letter-completeds",
                icon: LibraryBig,
                description: "Buat surat dari template",
                permissions: ['letter-completeds.index']
            },
        ],
    },
    {
        name: "Surat",
        icon: FileText,
        permissions: ['letters.index', 'letters-done.index'],
        dropdown: [
            { 
                name: "Surat Masuk", 
                href: "/letters",
                icon: Inbox,
                description: "Surat yang baru masuk",
                permissions: ['letters.index']
            },
            { 
                name: "Surat Selesai", 
                href: "/letter-completeds",
                icon: CheckSquare,
                description: "Surat yang telah selesai",
                permissions: ['letter-completeds.index']
            },
        ],
    },
    {
        name: "Settings",
        icon: Settings,
        permissions: ['roles.index', 'permissions.index', 'users.index', 'settings.index'],
        dropdown: [
            { 
                name: "Roles", 
                href: "/roles",
                icon: Shield,
                description: "Kelola peran pengguna",
                permissions: ['roles.index']
            },
            { 
                name: "Permissions", 
                href: "/permissions",
                icon: Key,
                description: "Kelola izin akses",
                permissions: ['permissions.index']
            },
            { 
                name: "Users", 
                href: "/users",
                icon: Users,
                description: "Kelola data pengguna",
                permissions: ['users.index']
            },
            {
                name: "Settings",
                href: "/settings",
                icon: Settings,
                description: "Pengaturan sistem aplikasi",
                permissions: ['settings.index'],
            },
        ],
    },
    // {
    //     name: "Settings",
    //     icon: Settings,
    //     href: "/admin/settings",
    //     permissions: ['settings.index'],
    //     description: "Pengaturan sistem aplikasi",
    // },
];

// Filter menu items berdasarkan permission
export const getFilteredMenuItems = () => {
    return menuItems.filter(item => {
        if (item.permissions && item.permissions.length > 0) {
            return hasAnyPermission(item.permissions);
        }
        return true;
    });
};

// Fungsi untuk filter dropdown items berdasarkan permission
export const getFilteredDropdown = (dropdownItems) => {
    if (!dropdownItems) return [];
    
    return dropdownItems.filter(subItem => {
        if (subItem.permissions && subItem.permissions.length > 0) {
            return hasAnyPermission(subItem.permissions);
        }
        return true;
    });
};