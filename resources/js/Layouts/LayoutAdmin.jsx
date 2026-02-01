/* ============================================================
   KODE LAMA: Top Navigation Bar
   (Dikomentari pada 2025-01-27 karena conversion ke Sidebar)
   ============================================================ */
/*
// import useState, useRef dan useEffect dari react
import { useState, useRef, useEffect } from "react";

// import usePage dari Inertia
import { usePage } from "@inertiajs/react";

// import components Logo
import Logo from "@/Components/Admin/Header/Logo";

// import components DesktopMenu
import DesktopMenu from "@/Components/Admin/Header/DesktopMenu";

// import components MobileMenu
import MobileMenu from "@/Components/Admin/Header/MobileMenu";

// import components UserDropdown
import UserDropdown from "@/Components/Admin/Header/UserDropdown";

// import icons dari lucide react
import { Menu, X } from "lucide-react";

// import Sweet Alert
import Swal from 'sweetalert2';

export default function LayoutAdmin({ children }) {

    // destruct auth dan flash dari props
    const { auth, flash } = usePage().props;

    // state mobile menu open
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    // state active dropdown
    const [activeDropdown, setActiveDropdown] = useState(null);

    // state untuk pathname
    const [currentPath, setCurrentPath] = useState("");

    // ref untuk dropdown container
    const dropdownRef = useRef(null);

    // ref untuk user dropdown container
    const userDropdownRef = useRef(null);

    // Fungsi untuk menutup semua dropdown
    const closeAllDropdowns = () => {
        setActiveDropdown(null);
    };

    // Fungsi untuk toggle dropdown
    const toggleDropdown = (dropdownName) => {
        if (activeDropdown === dropdownName) {
            setActiveDropdown(null);
        } else {
            setActiveDropdown(dropdownName);
        }
    };

    // Fungsi untuk handle klik dropdown item (untuk mobile)
    const handleDropdownItemClick = () => {
        setActiveDropdown(null);
        setIsMobileMenuOpen(false);
    };

    // useEffect untuk mendapatkan current path saat komponen mount dan update
    useEffect(() => {
        setCurrentPath(window.location.pathname);
    }, []);

    // Cek apakah route saat ini adalah create atau edit letter template
    const isLetterTemplateCreateOrEdit = 
        currentPath.startsWith('/admin/letter-templates/create') || 
        currentPath.includes('/admin/letter-templates/edit/');

    // useEffect untuk handle klik di luar dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
                    closeAllDropdowns();
                }
            }
        };

        // tambah event listener
        document.addEventListener("mousedown", handleClickOutside);
        
        // cleanup
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // useEffect untuk handle escape key
    useEffect(() => {
        const handleEscapeKey = (event) => {
            if (event.key === "Escape") {
                closeAllDropdowns();
                setIsMobileMenuOpen(false);
            }
        };

        document.addEventListener("keydown", handleEscapeKey);
        
        return () => {
            document.removeEventListener("keydown", handleEscapeKey);
        };
    }, []);

    // useEffect untuk menampilkan Sweet Alert jika ada flash message
    useEffect(() => {
        if (flash?.success) {
            Swal.fire({
                icon: 'success',
                title: 'SUCCESS!',
                text: flash.success,
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true,
            });
        }
    }, [flash]);

    return (
        <div className="min-h-screen bg-gray-200">
            // === KODE LAMA: Top Navigation ===
            <nav className="sticky top-0 z-50 bg-white shadow-sm">
                <div className={`px-4 mx-auto ${isLetterTemplateCreateOrEdit ? 'max-w-full' : 'max-w-7xl'} sm:px-6 lg:px-8`}>
                    <div className="flex justify-between h-16">
                        // Left Section: Logo & Desktop Menu
                        <div className="flex items-center">
                            <Logo />
                            
                            <div ref={dropdownRef} className="hidden ml-10 sm:flex sm:space-x-1">
                                <DesktopMenu
                                    activeDropdown={activeDropdown}
                                    toggleDropdown={toggleDropdown}
                                    closeAllDropdowns={closeAllDropdowns}
                                />
                            </div>
                        </div>

                        // Right Section: Notifications & User
                        <div className="flex items-center gap-3">
                            
                            <div ref={userDropdownRef}>
                                <UserDropdown
                                    auth={auth}
                                    activeDropdown={activeDropdown}
                                    toggleDropdown={toggleDropdown}
                                />
                            </div>

                            // Mobile menu button
                            <button
                                onClick={() => {
                                    setIsMobileMenuOpen(!isMobileMenuOpen);
                                    setActiveDropdown(null);
                                }}
                                className="inline-flex items-center justify-center p-2 text-gray-600 rounded-lg sm:hidden hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200"
                            >
                                {isMobileMenuOpen ? (
                                    <X className="w-6 h-6" />
                                ) : (
                                    <Menu className="w-6 h-6" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                // Mobile Menu
                {isMobileMenuOpen && (
                    <MobileMenu
                        auth={auth}
                        activeDropdown={activeDropdown}
                        toggleDropdown={toggleDropdown}
                        handleDropdownItemClick={handleDropdownItemClick}
                        setIsMobileMenuOpen={setIsMobileMenuOpen}
                    />
                )}
            </nav>

            // Main Content
            <main className="py-8">
                 <div className={`px-4 mx-auto ${isLetterTemplateCreateOrEdit ? 'max-w-full' : 'max-w-7xl'} sm:px-6 lg:px-8`}>
                    {children}
                </div>
            </main>
        </div>
    );
}
*/

/* ============================================================
   KODE BARU: Sidebar Layout
   ============================================================ */

// import useState, useRef dan useEffect dari react
import { useState, useRef, useEffect } from "react";

// import usePage dari Inertia
import { usePage } from "@inertiajs/react";

// import components Logo
import Logo from "@/Components/Admin/Header/Logo";

// import components DesktopMenu (VERTICAL VERSION)
import DesktopMenu from "@/Components/Admin/Header/DesktopMenu";

// import components UserDropdown
import UserDropdown from "@/Components/Admin/Header/UserDropdown";

// import icons dari lucide react
import { Menu, X, LayoutDashboard } from "lucide-react";

// import Sweet Alert
import Swal from "sweetalert2";

export default function LayoutAdmin({ children }) {
    // destruct auth dan flash dari props
    const { auth, flash } = usePage().props;

    // state mobile sidebar open
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    // state active dropdown untuk sidebar
    const [activeDropdown, setActiveDropdown] = useState(null);

    // state untuk pathname
    const [currentPath, setCurrentPath] = useState("");

    // ref untuk dropdown container
    const dropdownRef = useRef(null);

    // ref untuk user dropdown container
    const userDropdownRef = useRef(null);

    // Fungsi untuk menutup semua dropdown
    const closeAllDropdowns = () => {
        setActiveDropdown(null);
    };

    // Fungsi untuk toggle dropdown
    const toggleDropdown = (dropdownName) => {
        if (activeDropdown === dropdownName) {
            setActiveDropdown(null);
        } else {
            setActiveDropdown(dropdownName);
        }
    };

    // Fungsi untuk handle klik dropdown item
    const handleDropdownItemClick = () => {
        setActiveDropdown(null);
        setIsSidebarOpen(false);
    };

    // useEffect untuk mendapatkan current path saat komponen mount dan update
    useEffect(() => {
        setCurrentPath(window.location.pathname);
    }, []);

    // Cek apakah route saat ini adalah create atau edit letter template
    const isLetterTemplateCreateOrEdit =
        currentPath.startsWith("/admin/letter-templates/create") ||
        currentPath.includes("/admin/letter-templates/edit/");

    // useEffect untuk handle klik di luar dropdown
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                if (
                    userDropdownRef.current &&
                    !userDropdownRef.current.contains(event.target)
                ) {
                    closeAllDropdowns();
                }
            }
        };

        // tambah event listener
        document.addEventListener("mousedown", handleClickOutside);

        // cleanup
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // useEffect untuk handle escape key
    useEffect(() => {
        const handleEscapeKey = (event) => {
            if (event.key === "Escape") {
                closeAllDropdowns();
                setIsSidebarOpen(false);
            }
        };

        document.addEventListener("keydown", handleEscapeKey);

        return () => {
            document.removeEventListener("keydown", handleEscapeKey);
        };
    }, []);

    // useEffect untuk menampilkan Sweet Alert jika ada flash message
    useEffect(() => {
        if (flash?.success) {
            Swal.fire({
                icon: "success",
                title: "SUCCESS!",
                text: flash.success,
                showConfirmButton: false,
                timer: 2000,
                timerProgressBar: true,
            });
        }
    }, [flash]);

    return (
        <div className="min-h-screen bg-gray-200">
            {/* ========================================
                 KODE BARU: SIDEBAR LAYOUT
                 ======================================== */}

            {/* Fixed Sidebar untuk Desktop */}
            <aside className="fixed inset-y-0 left-0 z-50 hidden w-64 bg-white shadow-lg lg:flex lg:flex-col">
                {/* Logo Section */}
                <div className="flex items-center justify-center h-16 border-b border-gray-200">
                    <Logo />
                </div>

                {/* Navigation Menu (Vertical) */}
                <div ref={dropdownRef} className="flex-1 overflow-y-auto">
                    <nav className="px-4 py-4 space-y-1">
                        {/* Vertical Menu */}
                        <DesktopMenu
                            activeDropdown={activeDropdown}
                            toggleDropdown={toggleDropdown}
                            closeAllDropdowns={closeAllDropdowns}
                        />
                    </nav>
                </div>

                {/* User Section (Bottom Sidebar) */}
                <div className="flex-shrink-0 border-t border-gray-200">
                    <UserDropdown
                        auth={auth}
                        activeDropdown={activeDropdown}
                        toggleDropdown={toggleDropdown}
                    />
                </div>
            </aside>

            {/* Mobile Sidebar Overlay */}
            {isSidebarOpen && (
                <div className="fixed inset-0 z-50 lg:hidden">
                    {/* Backdrop */}
                    <div
                        className="fixed inset-0 bg-gray-900/50 transition-opacity"
                        onClick={() => setIsSidebarOpen(false)}
                    />

                    {/* Mobile Sidebar */}
                    <div className="fixed inset-y-0 left-0 flex w-full max-w-xs flex-col bg-white shadow-xl">
                        {/* Mobile Logo Header */}
                        <div className="flex items-center justify-between h-16 px-4 border-b border-gray-200">
                            <Logo />
                            <button
                                onClick={() => setIsSidebarOpen(false)}
                                className="p-2 text-gray-500 rounded-lg hover:bg-gray-100"
                            >
                                <X className="w-6 h-6" />
                            </button>
                        </div>

                        {/* Mobile Navigation */}
                        <div className="flex-1 overflow-y-auto">
                            <nav className="px-4 py-4 space-y-1">
                                {/* Dashboard Link Mobile */}
                                <a
                                    href="/dashboard"
                                    onClick={() => setIsSidebarOpen(false)}
                                    className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl ${
                                        currentPath === "/dashboard"
                                            ? "bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700"
                                            : "text-gray-700 hover:bg-gray-50"
                                    }`}
                                >
                                    <LayoutDashboard className="w-5 h-5 mr-3" />
                                    Dashboard
                                </a>

                                {/* Mobile Menu */}
                                <DesktopMenu
                                    activeDropdown={activeDropdown}
                                    toggleDropdown={toggleDropdown}
                                    closeAllDropdowns={closeAllDropdowns}
                                    isMobile={true}
                                    onItemClick={() => setIsSidebarOpen(false)}
                                />
                            </nav>
                        </div>

                        {/* Mobile User Section */}
                        <div className="flex-shrink-0 border-t border-gray-200">
                            <div className="px-4 py-4">
                                <div className="flex items-center">
                                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center">
                                        <svg
                                            className="w-5 h-5 text-white"
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path
                                                strokeLinecap="round"
                                                strokeLinejoin="round"
                                                strokeWidth={2}
                                                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                                            />
                                        </svg>
                                    </div>
                                    <div className="ml-3">
                                        <p className="text-sm font-semibold text-gray-900">
                                            {auth.user.name}
                                        </p>
                                        <p className="text-xs text-gray-500">
                                            {auth.user.email}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-4 grid grid-cols-2 gap-2">
                                    <a
                                        href="/admin/settings"
                                        className="flex items-center justify-center px-3 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200"
                                    >
                                        Settings
                                    </a>
                                    <form method="post" action="/admin/logout">
                                        <button
                                            type="submit"
                                            className="flex items-center justify-center w-full px-3 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700"
                                        >
                                            Sign Out
                                        </button>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Mobile Header Button */}
            <button
                onClick={() => setIsSidebarOpen(true)}
                className="fixed top-4 left-4 z-40 p-2 text-gray-600 bg-white rounded-lg shadow-md lg:hidden hover:text-gray-900 hover:bg-gray-100 transition-colors duration-200"
            >
                <Menu className="w-6 h-6" />
            </button>

            {/* Main Content dengan margin kiri untuk sidebar */}
            <main className="lg:pl-64">
                <div
                    className={`px-4 py-8 mx-auto ${isLetterTemplateCreateOrEdit ? "max-w-full" : "max-w-7xl"} sm:px-6 lg:px-8`}
                >
                    {children}
                </div>
            </main>
        </div>
    );
}
