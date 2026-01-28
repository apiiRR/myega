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
                href: "/admin/letter-templates",
                icon: FileText,
                description: "Kelola jenis-jenis surat",
                permissions: ['letter-templates.index']
            },
            // { 
            //     name: "Data Penduduk", 
            //     href: "/admin/residents",
            //     icon: Users,
            //     description: "Data warga desa",
            //     permissions: ['residents.index']
            // },
            {
                name: "Directorates",
                href: "/admin/directorates",
                icon: UserStar,
                description: "Pengaturan direktorat",
                permissions: ['directorates.index'],
            },
            {
                name: "Divisions",
                href: "/admin/divisions",
                icon: Users,
                description: "Pengaturan divisi",
                permissions: ['divisions.index'],
            },
        ],
    },
    {
        name: "Surat",
        icon: FileText,
        permissions: ['letters.index', 'letters-done.index'],
        dropdown: [
            // { 
            //     name: "Ajukan Surat Baru", 
            //     href: "/admin/letters",
            //     icon: MailPlus,
            //     description: "Buat permohonan surat baru",
            //     permissions: ['letter-templates.index']
            // },
            { 
                name: "Master Surat", 
                href: "/admin/letter-templates",
                icon: FileText,
                description: "Kelola jenis-jenis surat",
                permissions: ['letter-templates.index']
            },
            { 
                name: "Riwayat Surat", 
                href: "/admin/letter-completeds",
                icon: CheckSquare,
                description: "Riwayat semua surat",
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
                href: "/admin/roles",
                icon: Shield,
                description: "Kelola peran pengguna",
                permissions: ['roles.index']
            },
            { 
                name: "Permissions", 
                href: "/admin/permissions",
                icon: Key,
                description: "Kelola izin akses",
                permissions: ['permissions.index']
            },
            { 
                name: "Users", 
                href: "/admin/users",
                icon: Users,
                description: "Kelola data pengguna",
                permissions: ['users.index']
            },
            {
                name: "Settings",
                href: "/admin/settings",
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