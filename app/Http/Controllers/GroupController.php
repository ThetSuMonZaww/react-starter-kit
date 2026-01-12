<?php

namespace App\Http\Controllers;

use App\Models\Group;
use Inertia\Inertia;
use Illuminate\Http\Request;
use App\Models\Category;

class GroupController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $groups = Group::with('category:id,name')->get(); // Assuming you have a Group model
        $categories = Category::all();
        return Inertia::render('groups/index', [
            'groups' => $groups,
            'categories' => $categories,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('groups/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd( $request->all() );
        $data = $request->validate([
            'name' => 'required|string',
            'code' => 'required|string|unique:groups,code|max:10',
            'category_id' => 'required|numeric|not_in:0',
            'description' => 'nullable|string',
        ],
        [
            'category_id.not_in' => 'The category field is required.',
        ]);
        //  dd( $data );
        $data['code'] = strtoupper(str_replace(' ', '', $data['code']));
        Group::create($data);

        return redirect()->route('groups.index')->with('success', 'Group created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $group = Group::findOrFail($id);
        return Inertia::render('groups/show', [
            'group' => $group,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $group = Group::findOrFail($id);
        return Inertia::render('groups/edit', [
            'group' => $group,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'code' => 'required|string|unique:groups,code,'.$id.'|max:10',
            'category_id' => 'required|numeric|not_in:0',
            'description' => 'nullable|string',
        ],
        [
            'category_id.not_in' => 'The category field is required.',
        ]);

        $data['code'] = strtoupper(str_replace(' ', '', $data['code']));
        $group = Group::findOrFail($id);
        $group->update($data);

        return redirect()->route('groups.index')->with('success', 'Group updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $group = Group::findOrFail($id);
        $group->delete();

        return redirect()->route('groups.index')->with('success', 'Group deleted successfully.');
    }

    public function getByCategory($categoryId)
    {
        return response()->json(
            Group::where('category_id', $categoryId)->get()
        );
    }
}
