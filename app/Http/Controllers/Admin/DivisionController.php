<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

use Illuminate\Http\RedirectResponse;
use Illuminate\Routing\Controllers\Middleware;
use Illuminate\Routing\Controllers\HasMiddleware;
use App\Models\User;
use App\Models\Directorate;
use App\Models\Division;
use Inertia\Inertia;
use Inertia\Response;

class DivisionController extends Controller
{
        /**
     * middleware
     *
     * @return array
     */
    public static function middleware(): array
    {
        return [
            new Middleware(['permission:divisions.index'], only: ['index']),
            new Middleware(['permission:divisions.create'], only: ['create', 'store']),
            new Middleware(['permission:divisions.edit'], only: ['edit', 'update']),
            new Middleware(['permission:divisions.delete'], only: ['destroy']),
        ];
    }

    /**
     * index
     *
     * @return Response
     */
    public function index(): Response
    {
        $divisions = Division::query()
            ->with(['generalManager', 'directorate'])
            ->when(request()->q, function ($query) {
                $query->where('name', 'like', '%' . request()->q . '%');
            })
            ->latest()
            ->paginate(10);

            // dd($divisions);

        $divisions->appends(['q' => request()->q]);

        return Inertia::render('Admin/Divisions/Index', [
            'divisions' => $divisions,
        ]);
    }

    /**
     * create
     *
     * @return Response
     */
    public function create(): Response
    {
        return Inertia::render('Admin/Divisions/Create', [
            'generalManager' => User::select('id', 'name')->orderBy('name')->get(),
            'directorate' => Directorate::select('id', 'name')->orderBy('name')->get(),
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
            'generalManager.*'            => 'exists:user,id',
            'directorate.*'            => 'exists:directorate,id',
            'name'           => 'required|string|max:255',
        ]);

        Division::create([
            'name'           => $request->name,
            'general_manager_id'            => $request->generalManager,
            'directorates_id'            => $request->directorate,
        ]);

        return redirect()
            ->route('admin.divisions.index')
            ->with('success', 'Data division berhasil ditambahkan.');
    }

    /**
     * destroy
     *
     * @param  Role $role
     * @return RedirectResponse
     */
    public function destroy(Division $division): RedirectResponse
    {
        $division->delete();

        return redirect()
            ->route('admin.divisions.index')
            ->with('success', 'Division deleted successfully.');
    }
}
