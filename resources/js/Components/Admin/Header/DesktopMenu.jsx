/* ============================================================
   KODE LAMA: Horizontal Menu (Top Navigation)
   (Dikomentari pada 2025-01-27 karena conversion ke Sidebar)
   ============================================================ */
/*
// import Link dari Inertia
import { Link } from "@inertiajs/react";

// import icons dari lucide react
import { ChevronDown } from "lucide-react";

// import menuConfig
import { menuItems, getFilteredMenuItems, getFilteredDropdown } from "./menuConfig";

// import MenuDropdown component
import MenuDropdown from "./MenuDropdown";

export default function DesktopMenu({ activeDropdown, toggleDropdown, closeAllDropdowns }) {

    // Filter menu items
    const filteredMenuItems = getFilteredMenuItems();

    return (
        <>
            {filteredMenuItems.map((item) => {

                // Filter dropdown items
                const filteredDropdown = getFilteredDropdown(item.dropdown);

                // Hide dropdown if it has no items
                if (item.dropdown && filteredDropdown.length === 0) {
                    return null;
                }

                return (
                    <div key={item.name} className="relative">
                        {item.dropdown ? (
                            <div className="relative">
                                <button
                                    onClick={() => toggleDropdown(item.name)}
                                    className={`inline-flex items-center px-3 py-2.5 text-sm font-medium rounded-xl transition-all duration-200 hover:bg-gray-50 hover:text-gray-900 border border-transparent hover:border-gray-200 ${activeDropdown === item.name
                                            ? "bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200 shadow-sm"
                                            : "text-gray-700"
                                        }`}
                                >
                                    <item.icon className="w-5 h-5 mr-2.5" />
                                    {item.name}
                                    <ChevronDown
                                        className={`w-5 h-5 ml-2 transition-transform duration-200 ${activeDropdown === item.name
                                                ? "rotate-180 text-blue-600"
                                                : "text-gray-400"
                                            }`}
                                    />
                                </button>

                                {activeDropdown === item.name && filteredDropdown.length > 0 && (
                                    <MenuDropdown
                                        item={item}
                                        filteredDropdown={filteredDropdown}
                                        closeDropdown={() => toggleDropdown(null)}
                                    />
                                )}
                            </div>
                        ) : (
                            <Link
                                href={item.href}
                                onClick={closeAllDropdowns}
                                className={`inline-flex items-center px-4 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 hover:bg-gray-50 hover:text-gray-900 border border-transparent hover:border-gray-200 ${item.current
                                        ? "bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200 shadow-sm"
                                        : "text-gray-700"
                                    }`}
                            >
                                <item.icon className="w-5 h-5 mr-2.5" />
                                {item.name}
                            </Link>
                        )}
                    </div>
                );
            })}
        </>
    );
}
*/

/* ============================================================
   KODE BARU: Vertical Menu (Sidebar)
   ============================================================ */

// import Link dari Inertia
import { Link } from "@inertiajs/react";

// import useState dan useEffect dari react
import { useState, useEffect } from "react";

// import icons dari lucide react
import { ChevronRight, ChevronUp } from "lucide-react";

// import menuConfig
import { getFilteredMenuItems, getFilteredDropdown } from "./menuConfig";

// import MenuDropdown component
import MenuDropdown from "./MenuDropdown";

export default function DesktopMenu({
    activeDropdown,
    toggleDropdown,
    closeAllDropdowns,
    isMobile = false,
    onItemClick,
}) {
    // Filter menu items (diproses sekali saat mount untuk menghindari error context)
    const filteredMenuItems = useState(() => getFilteredMenuItems())[0];

    // State untuk current path (untuk active menu)
    const [currentPath, setCurrentPath] = useState("");

    // useEffect untuk mendapatkan current path saat mount
    useEffect(() => {
        setCurrentPath(window.location.pathname);
    }, []);

    // Fungsi untuk check apakah menu/submenu active
    // NOTE: getFilteredDropdown tidak dipanggil di sini untuk menghindari error context
    const isMenuActive = (item) => {
        // Jika item punya dropdown, cek apakah ada submenu yang active
        if (item.dropdown && item.dropdown.length > 0) {
            // Cek langsung tanpa filter permission (sudah difilter di filteredMenuItems)
            return item.dropdown.some(
                (subItem) =>
                    currentPath === subItem.href ||
                    currentPath.startsWith(subItem.href + "/") ||
                    (subItem.href.endsWith("/") &&
                        currentPath.startsWith(subItem.href)),
            );
        }
        // Jika item langsung (tanpa dropdown), cek href
        return (
            currentPath === item.href ||
            currentPath.startsWith(item.href + "/") ||
            (item.href.endsWith("/") && currentPath.startsWith(item.href))
        );
    };

    // Fungsi untuk check apakah submenu active
    const isSubMenuActive = (subItem) => {
        return (
            currentPath === subItem.href ||
            currentPath.startsWith(subItem.href + "/") ||
            (subItem.href.endsWith("/") && currentPath.startsWith(subItem.href))
        );
    };

    // Handle item click
    const handleItemClick = (itemName) => {
        toggleDropdown(itemName);
        if (onItemClick) onItemClick();
    };

    return (
        <>
            {filteredMenuItems.map((item) => {
                // Filter dropdown items
                const filteredDropdown = getFilteredDropdown(item.dropdown);

                // Hide dropdown if it has no items
                if (item.dropdown && filteredDropdown.length === 0) {
                    return null;
                }

                // Cek apakah menu ini active
                const menuActive = isMenuActive(item);

                // Tentukan apakah dropdown harus terbuka:
                // Terbuka jika menuActive (submenu sedang aktif) ATAU activeDropdown (user sedang membuka)
                const shouldExpand = menuActive || activeDropdown === item.name;

                return (
                    <div key={item.name}>
                        {item.dropdown ? (
                            <div className="relative">
                                {/* Vertical Dropdown Button */}
                                <button
                                    onClick={() => handleItemClick(item.name)}
                                    className={`flex items-center justify-between w-full px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 hover:bg-gray-50 hover:text-gray-900 border border-transparent hover:border-gray-200 ${
                                        shouldExpand
                                            ? "bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200 shadow-sm"
                                            : "text-gray-700"
                                    } ${isMobile ? "text-base py-3.5" : ""}`}
                                >
                                    <div className="flex items-center">
                                        <item.icon
                                            className={`w-5 h-5 ${shouldExpand ? "text-blue-600" : "text-gray-400"}`}
                                        />
                                        <span className="ml-3">
                                            {item.name}
                                        </span>
                                    </div>
                                    {/* Chevron Icon with smooth rotation */}
                                    {shouldExpand ? (
                                        <ChevronUp
                                            className={`w-4 h-4 transition-transform duration-200 ${shouldExpand ? "rotate-180 text-blue-600" : "text-gray-400"}`}
                                        />
                                    ) : (
                                        <ChevronRight className="w-4 h-4 text-gray-400" />
                                    )}
                                </button>

                                {/* Vertical Dropdown Content - TETAP TERBUKA JIKA ADA SUBMENU AKTIF */}
                                {shouldExpand &&
                                    filteredDropdown.length > 0 && (
                                        <div className="mt-1 ml-4 mr-2 space-y-1 border-l-2 border-gray-100">
                                            {filteredDropdown.map((subItem) => {
                                                // Cek apakah submenu active
                                                const subMenuActive =
                                                    isSubMenuActive(subItem);

                                                return (
                                                    <Link
                                                        key={subItem.name}
                                                        href={subItem.href}
                                                        onClick={() => {
                                                            closeAllDropdowns();
                                                            if (onItemClick)
                                                                onItemClick();
                                                        }}
                                                        className={`flex items-center px-4 py-2.5 text-sm rounded-lg transition-colors duration-150 group ${
                                                            subMenuActive
                                                                ? "bg-blue-50 text-blue-700"
                                                                : "text-gray-600 hover:bg-white hover:text-blue-700"
                                                        }`}
                                                    >
                                                        <subItem.icon
                                                            className={`w-4 h-4 mr-3 ${subMenuActive ? "text-blue-600" : "text-gray-400 group-hover:text-blue-600"}`}
                                                        />
                                                        <div className="flex-1">
                                                            <div
                                                                className={`font-medium ${subMenuActive ? "text-blue-700" : ""}`}
                                                            >
                                                                {subItem.name}
                                                            </div>
                                                            {subItem.description && (
                                                                <div
                                                                    className={`text-xs mt-0.5 ${subMenuActive ? "text-blue-500" : "text-gray-400"}`}
                                                                >
                                                                    {
                                                                        subItem.description
                                                                    }
                                                                </div>
                                                            )}
                                                        </div>
                                                        {/* Active indicator */}
                                                        {subMenuActive && (
                                                            <div className="w-1.5 h-1.5 rounded-full bg-blue-600 ml-auto" />
                                                        )}
                                                    </Link>
                                                );
                                            })}
                                        </div>
                                    )}
                            </div>
                        ) : (
                            <Link
                                href={item.href}
                                onClick={() => {
                                    closeAllDropdowns();
                                    if (onItemClick) onItemClick();
                                }}
                                className={`flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 hover:bg-gray-50 hover:text-gray-900 border border-transparent hover:border-gray-200 ${
                                    menuActive
                                        ? "bg-gradient-to-r from-blue-50 to-blue-100 text-blue-700 border border-blue-200 shadow-sm"
                                        : "text-gray-700"
                                } ${isMobile ? "text-base py-3.5" : ""}`}
                            >
                                <item.icon
                                    className={`w-5 h-5 ${menuActive ? "text-blue-600" : ""}`}
                                />
                                <span className="ml-3">{item.name}</span>
                                {/* Active indicator */}
                                {menuActive && (
                                    <div className="w-1.5 h-6 rounded-full bg-blue-600 ml-auto" />
                                )}
                            </Link>
                        )}
                    </div>
                );
            })}
        </>
    );
}
