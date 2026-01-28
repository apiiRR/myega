<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Routing\Controllers\HasMiddleware;
use App\Models\User;
use App\Models\Directorate;
use Inertia\Inertia;
use Inertia\Response;

class DirectorateController extends Controller
{
        /**
     * middleware
     *
     * @return array
     */
    public static function middleware(): array
    {
        return [
            new Middleware(['permission:directorates.index'], only: ['index']),
            new Middleware(['permission:directorates.create'], only: ['create', 'store']),
            new Middleware(['permission:directorates.edit'], only: ['edit', 'update']),
            new Middleware(['permission:directorates.delete'], only: ['destroy']),
        ];
    }

    /**
     * index
     *
     * @return Response
     */
    public function index(): Response
    {
        $directorates = Directorate::query()
            ->with('bod')
            ->when(request()->q, function ($query) {
                $query->where('name', 'like', '%' . request()->q . '%');
            })
            ->latest()
            ->paginate(10);

        $directorates->appends(['q' => request()->q]);

        return Inertia::render('Admin/Directorates/Index', [
            'directorates' => $directorates,
        ]);
    }

    /**
     * create
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('Admin/Directorates/Create', [
            'bod' => User::select('id', 'name')->orderBy('name')->get(),
        ]);
    }

    /**
     * store
     *
     * @param  Request $request
     * @return RedirectResponse
     */
    public function store(Request $request): RedirectResponse
    {
        $request->validate([
            'bod.*'            => 'exists:user,id',
            'name'           => 'required|string|max:255',
        ]);

        Directorate::create([
            'bod_id'            => $request->bod,
            'name'           => $request->name,
        ]);

        return redirect()
            ->route('admin.directorates.index')
            ->with('success', 'Data direktorat berhasil ditambahkan.');
    }

    /**
     * destroy
     *
     * @param  Role $role
     * @return RedirectResponse
     */
    public function destroy(Directorate $directorate): RedirectResponse
    {
        $directorate->delete();

        return redirect()
            ->route('admin.directorates.index')
            ->with('success', 'Directorate deleted successfully.');
    }
}

