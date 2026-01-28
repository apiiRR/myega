// import Head dan Link dari Inertia
import { Head, Link, usePage } from "@inertiajs/react";

// import LayoutAdmin
import LayoutAdmin from "@/Layouts/LayoutAdmin";

// import hasAnyPermission
import hasAnyPermission from "@/Utils/Permission";

// import icons
import { Edit } from "lucide-react";

// import component PageHeader
import PageHeader from "@/Shared/PageHeader";

// import component TableEmpty
import TableEmpty from "@/Shared/TableEmpty";

// import component Search
import Search from "@/Shared/Search";

// import component Pagination
import Pagination from "@/Shared/Pagination";

// import component Delete
import Delete from "@/Shared/Delete";

export default function UsersIndex() {
    // destruct props "users"
    const { directorates } = usePage().props;

    return (
        <>
            <Head title={`Direktorat - ${import.meta.env.VITE_APP_NAME}`} />
            <LayoutAdmin>
                {/* Header */}
                <div className="mb-8">
                    <PageHeader
                        showButton
                        title="Direktorat"
                        description="Kelola data direktorat"
                        action="/admin/directorates/create"
                        actionText="Tambah Direktorat"
                        permission="directorates.create"
                    />
                </div>

                {/* Card */}
                <div className="p-6 bg-white rounded-xl shadow-sm">
                    <Search URL={"/admin/directorates"} />

                    {/* Table */}
                    <div className="overflow-x-auto border border-gray-200 rounded-lg mt-5">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                                        No.
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                                        Nama
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                                        Direktur
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase w-7">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {directorates &&
                                directorates.data.length > 0 ? (
                                    directorates.data.map(
                                        (directorate, index) => (
                                            <tr
                                                key={directorate.id}
                                                className="hover:bg-gray-50"
                                            >
                                                <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                    {++index +
                                                        (directorates.current_page -
                                                            1) *
                                                            directorates.per_page}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-900">
                                                    {directorate.name}
                                                </td>
                                                <td className="px-6 py-4 text-sm text-gray-900">
                                                    {directorate.bod?.name}
                                                </td>
                                                <td className="px-6 py-4">
                                                    <div className="flex items-center space-x-2">
                                                        {hasAnyPermission([
                                                            "directorates.delete",
                                                        ]) && (
                                                            <Delete
                                                                URL={
                                                                    "/admin/directorates"
                                                                }
                                                                id={
                                                                    directorate.id
                                                                }
                                                            />
                                                        )}
                                                    </div>
                                                </td>
                                            </tr>
                                        ),
                                    )
                                ) : (
                                    <TableEmpty
                                        title="Tidak ada Direktorat"
                                        description="Silahkan tambahkan direktorat baru"
                                        colSpan={5}
                                    />
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="my-3">
                        <Pagination links={directorates.links} />
                    </div>
                </div>
            </LayoutAdmin>
        </>
    );
}
