// import Link dari inertiajs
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

export default function MobileMenu({ isMenuOpen, setIsMenuOpen, auth }) {
    // state untuk dropdown surat
    const [suratDropdownOpen, setSuratDropdownOpen] = useState(false);

    // jika menu tidak terbuka, kembalikan null
    if (!isMenuOpen) return null;

    // fungsi untuk menutup menu saat link diklik
    const handleLinkClick = () => {
        // tutup menu
        setIsMenuOpen(false);

        // tutup dropdown surat
        setSuratDropdownOpen(false);
    };

    return (
        <div className="md:hidden pb-4 border-t border-gray-100 mt-2">
            <div className="flex flex-col space-y-1 pt-4 px-4">
                <>
                    {/* Login – Mobile */}
                    <Link
                        href="/admin/login"
                        onClick={handleLinkClick}
                        className="inline-flex items-center px-4 py-3 text-sm font-medium rounded-xl bg-white text-gray-900 hover:bg-gray-50 transition-all duration-200 border border-gray-200"
                    >
                        <UserLock className="size-5 mr-3" />
                        Login
                    </Link>
                </>
            </div>
        </div>
    );
}
