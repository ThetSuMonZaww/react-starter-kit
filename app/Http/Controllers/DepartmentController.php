<?php

namespace App\Http\Controllers;

use App\Models\Department;
use App\Models\Branch;
use Inertia\Inertia;
use Illuminate\Http\Request;

class DepartmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $departments = Department::with('branch:id,branch_name')->get();// Assuming you have a Department model
        $branches = Branch::all();
        return Inertia::render('departments/index', [
            'departments' => $departments,
            'branches' => $branches,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('departments/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
                'department_name' => 'required|string|unique:departments,Department_name',
                'branch_id' => 'required|integer',
            ],
            [
                'branch_id.required' => 'Branch is required.',
            ]
        );

        Department::create($data);

        return redirect()->route('departments.index')->with('success', 'Department created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $department = Department::findOrFail($id);
        return Inertia::render('departments/show', [
            'department' => $department,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $department = Department::findOrFail($id);
        return Inertia::render('departments/edit', [
            'department' => $department,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $data = $request->validate([
                'department_name' => 'required|string|unique:departments,Department_name,'.$id,
                'branch_id' => 'required|integer',
            ],
            [
                'branch_id.required' => 'Branch is required.',
            ]
        );

        $department = Department::findOrFail($id);
        $department->update($data);

        return redirect()->route('departments.index')->with('success', 'Department updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $department = Department::findOrFail($id);
        $department->delete();

        return redirect()->route('departments.index')->with('success', 'Department deleted successfully.');
    }

    public function getByBranch($branchId)
    {
        return response()->json(
            Department::where('branch_id', $branchId)->get()
        );
    }

}
