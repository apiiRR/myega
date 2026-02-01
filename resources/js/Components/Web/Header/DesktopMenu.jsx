// import Link  dari inertiajs
import { Link } from "@inertiajs/react";

// import useState dari react
import { useState } from "react";

// import icons
import {
    LayoutDashboard,
    UserLock,
    Mail,
    ChevronDown,
    FileText,
    FolderOpen,
} from "lucide-react";

export default function DesktopMenu({ auth }) {
    // state untuk dropdown
    const [activeDropdown, setActiveDropdown] = useState(null);

    // fungsi untuk toggle dropdown
    const toggleDropdown = (dropdownName) => {
        // jika dropdown sedang terbuka, tutup dropdown
        setActiveDropdown(
            activeDropdown === dropdownName ? null : dropdownName,
        );
    };

    // fungsi untuk menutup semua dropdown
    const closeAllDropdowns = () => {
        // tutup semua dropdown
        setActiveDropdown(null);
    };

    return (
        <div className="hidden md:flex items-center gap-4">
            <>
                {/* Login */}
                <Link
                    href="/login"
                    className="inline-flex items-center px-5 py-2.5 text-sm font-medium
                            rounded-xl bg-white/90 text-gray-900
                            hover:bg-white transition-all duration-200
                            border border-gray-200 group"
                >
                    <UserLock className="size-5 mr-2.5" />
                    Login
                </Link>
            </>
        </div>
    );
}
