// import Head dan Link dari Inertia
import { Head, Link, useForm, usePage } from "@inertiajs/react";

// import LayoutAdmin
import LayoutAdmin from "@/Layouts/LayoutAdmin";

// import icons
import { Save } from "lucide-react";

// import component PageHeader
import PageHeader from "@/Shared/PageHeader";

export default function UsersCreate() {
    // bod dari controller
    const { generalManager, directorate } = usePage().props;

    // useForm untuk mengelola form data
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        generalManager: "",
        directorate: "",
    });

    // fungsi handleSubmit
    const handleSubmit = (e) => {
        e.preventDefault();

        // kirim data ke server
        post("/admin/divisions");
    };

    return (
        <>
            <Head title={`Tambah Divisi - ${import.meta.env.VITE_APP_NAME}`} />
            <LayoutAdmin>
                {/* Header */}
                <div className="mb-8">
                    <PageHeader
                        title="Tambah Divisi"
                        description="Buat data divisi"
                    />
                </div>

                {/* Card */}
                <div className="p-6 bg-white rounded-xl shadow-sm">
                    <form onSubmit={handleSubmit}>
                        <div className="space-y-6">
                            {/* Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Nama
                                </label>
                                <input
                                    type="text"
                                    value={data.name}
                                    onChange={(e) =>
                                        setData("name", e.target.value)
                                    }
                                    className={`w-full px-4 py-2 border rounded-lg ${errors.name ? "border-red-500" : "border-gray-300"}`}
                                    placeholder="Corporate ABC"
                                />
                                {errors.name && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.name}
                                    </p>
                                )}
                            </div>

                            {/* General Manager */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    General Manager
                                </label>
                                <select
                                    value={data.generalManager}
                                    onChange={(e) =>
                                        setData(
                                            "generalManager",
                                            e.target.value,
                                        )
                                    }
                                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.generalManager ? "border-red-500" : "border-gray-300"}`}
                                >
                                    <option value="">
                                        -- Pilih General Manager --
                                    </option>
                                    {generalManager &&
                                        generalManager.map((user) => (
                                            <option
                                                key={user.id}
                                                value={user.id}
                                            >
                                                {user.name}
                                            </option>
                                        ))}
                                </select>
                                {errors.generalManager && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.generalManager}
                                    </p>
                                )}
                            </div>

                            {/* Direktorat */}
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    Direktorat
                                </label>
                                <select
                                    value={data.directorate}
                                    onChange={(e) =>
                                        setData("directorate", e.target.value)
                                    }
                                    className={`w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${errors.directorate ? "border-red-500" : "border-gray-300"}`}
                                >
                                    <option value="">
                                        -- Pilih Direktorat --
                                    </option>
                                    {directorate &&
                                        directorate.map((user) => (
                                            <option
                                                key={user.id}
                                                value={user.id}
                                            >
                                                {user.name}
                                            </option>
                                        ))}
                                </select>
                                {errors.directorate && (
                                    <p className="mt-1 text-sm text-red-600">
                                        {errors.directorate}
                                    </p>
                                )}
                            </div>
                        </div>

                        {/* Tombol Aksi */}
                        <div className="flex justify-start space-x-3 pt-6">
                            <Link
                                href="/admin/directorates"
                                className="px-6 py-2.5 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
                            >
                                Batal
                            </Link>
                            <button
                                type="submit"
                                disabled={processing}
                                className="inline-flex items-center px-6 py-2.5 text-sm font-semibold text-white bg-blue-600 rounded-lg hover:bg-blue-700 disabled:opacity-50"
                            >
                                <Save className="w-4 h-4 mr-2" />
                                {processing ? "Menyimpan..." : "Simpan"}
                            </button>
                        </div>
                    </form>
                </div>
            </LayoutAdmin>
        </>
    );
}
