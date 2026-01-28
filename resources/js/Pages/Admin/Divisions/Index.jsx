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
    const { divisions } = usePage().props;

    return (
        <>
            <Head title={`Divisions - ${import.meta.env.VITE_APP_NAME}`} />
            <LayoutAdmin>
                {/* Header */}
                <div className="mb-8">
                    <PageHeader
                        showButton
                        title="Divisi"
                        description="Kelola data divisimm"
                        action="/admin/divisions/create"
                        actionText="Tambah Divisi"
                        permission="divisions.create"
                    />
                </div>

                {/* Card */}
                <div className="p-6 bg-white rounded-xl shadow-sm">
                    <Search URL={"/admin/divisions"} />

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
                                        General Manager
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase">
                                        Direktorat
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-700 uppercase w-7">
                                        Aksi
                                    </th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {divisions && divisions.data.length > 0 ? (
                                    divisions.data.map((division, index) => (
                                        <tr
                                            key={division.id}
                                            className="hover:bg-gray-50"
                                        >
                                            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                {++index +
                                                    (divisions.current_page -
                                                        1) *
                                                        divisions.per_page}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                {division.name}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                {division.general_manager.name}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                {division.directorate.name}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center space-x-2">
                                                    {hasAnyPermission([
                                                        "divisions.delete",
                                                    ]) && (
                                                        <Delete
                                                            URL={
                                                                "/admin/divisions"
                                                            }
                                                            id={division.id}
                                                        />
                                                    )}
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                ) : (
                                    <TableEmpty
                                        title="Tidak ada Divisi"
                                        description="Silahkan tambahkan divisi baru"
                                        colSpan={5}
                                    />
                                )}
                            </tbody>
                        </table>
                    </div>

                    {/* Pagination */}
                    <div className="my-3">
                        <Pagination links={divisions.links} />
                    </div>
                </div>
            </LayoutAdmin>
        </>
    );
}
