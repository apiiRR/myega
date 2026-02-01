/* ============================================================
   KODE LAMA: User Dropdown (Top Navigation)
   (Dikomentari pada 2025-01-27 karena conversion ke Sidebar)
   ============================================================ */
/*
// import Link dari Inertia
import { Link } from "@inertiajs/react";

// import icons dari lucide react
import { User, Settings, LogOut } from "lucide-react";

export default function UserDropdown({ auth, activeDropdown, toggleDropdown }) {

    // User navigation
    const userNavigation = [
        { 
            name: "Settings", 
            href: "/admin/settings",
            icon: Settings
        },
        { 
            name: "Sign out", 
            href: "/admin/logout", 
            method: "post",
            icon: LogOut
        },
    ];

    return (
        <div className="relative">
            <div className="flex items-center gap-3">
                <div className="hidden text-right sm:block">
                    <p className="text-sm font-semibold text-gray-900">
                        {auth.user.name}
                    </p>
                    <p className="text-xs text-gray-500 font-medium">
                        {auth.user.email}
                    </p>
                </div>
                <div className="relative">
                    <button
                        onClick={() => toggleDropdown("user")}
                        className="relative flex items-center max-w-xs text-sm rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform hover:scale-105 duration-200"
                    >
                        <div className="relative w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-md">
                            <User className="w-5 h-5 text-white" />
                            <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                        </div>
                    </button>

                    {activeDropdown === "user" && (
                        <div className="absolute right-0 z-20 w-56 py-2 mt-5 origin-top-right bg-white rounded-xl shadow-xl border border-gray-200">
                            <div className="px-4 py-3 border-b border-gray-100 bg-gray-50/50">
                                <p className="text-sm font-semibold text-gray-900">
                                    {auth.user.name}
                                </p>
                                <p className="text-xs text-gray-500 truncate">
                                    {auth.user.email}
                                </p>
                            </div>
                            <div className="py-1">
                                {userNavigation.map((item) => (
                                    <Link
                                        key={item.name}
                                        href={item.href}
                                        method={item.method || "get"}
                                        as="button"
                                        onClick={() => toggleDropdown(null)}
                                        className="flex items-center w-full px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors duration-150 group"
                                    >
                                        <item.icon className="w-4 h-4 mr-3 text-gray-400 group-hover:text-blue-600" />
                                        <span className="font-medium">
                                            {item.name}
                                        </span>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
*/

/* ============================================================
   KODE BARU: User Dropdown (Sidebar Layout)
   ============================================================ */

// import Link dari Inertia
import { Link } from "@inertiajs/react";

// import icons dari lucide react
import { User, Settings, LogOut, ChevronUp } from "lucide-react";

export default function UserDropdown({ auth, activeDropdown, toggleDropdown }) {
    // User navigation
    const userNavigation = [
        {
            name: "Sign out",
            href: "/admin/logout",
            method: "post",
            icon: LogOut,
        },
    ];

    return (
        <div className="p-4">
            <div className="relative">
                {/* User Info with Toggle Button */}
                <button
                    onClick={() => toggleDropdown("user")}
                    className="flex items-center w-full p-3 text-sm transition-all duration-200 bg-gray-50 rounded-xl hover:bg-gray-100 border border-gray-200"
                >
                    <div className="relative flex-shrink-0">
                        <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center shadow-sm">
                            <User className="w-5 h-5 text-white" />
                        </div>
                    </div>
                    <div className="flex-1 ml-3 text-left">
                        <p className="text-sm font-semibold text-gray-900 truncate">
                            {auth.user.name}
                        </p>
                        <p className="text-xs text-gray-500 truncate">
                            {auth.user.email}
                        </p>
                    </div>
                    <ChevronUp
                        className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${activeDropdown === "user" ? "rotate-180" : ""}`}
                    />
                </button>

                {/* Dropdown Menu */}
                {activeDropdown === "user" && (
                    <div className="absolute bottom-full left-0 right-0 z-20 mb-2 bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
                        <div className="py-1">
                            {userNavigation.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    method={item.method || "get"}
                                    as="button"
                                    onClick={() => toggleDropdown(null)}
                                    className="flex items-center w-full px-4 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-700 transition-colors duration-150 group"
                                >
                                    <item.icon className="w-4 h-4 mr-3 text-gray-400 group-hover:text-blue-600" />
                                    <span className="font-medium">
                                        {item.name}
                                    </span>
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}
