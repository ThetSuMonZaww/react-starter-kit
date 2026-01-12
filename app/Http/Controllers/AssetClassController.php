<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\AssetClass;
use Inertia\Inertia;
use App\Models\Group;

class AssetClassController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $asset_classes = AssetClass::with('group:id,name')->get(); // Assuming you have a AssetClass model
        $groups = Group::all();
        return Inertia::render('asset_classes/index', [
            'asset_classes' => $asset_classes,
            'groups' => $groups,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('asset_classes/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd( $request->all() );
        $data = $request->validate([
            'name' => 'required|string',
            'code' => 'required|string|unique:asset_classes,code|max:10',
            'group_id' => 'required|numeric|not_in:0',
            'description' => 'nullable|string',
        ],
        [
            'group_id.not_in' => 'The group field is required.',
        ]);
        //  dd( $data );
        $data['code'] = strtoupper(str_replace(' ', '', $data['code']));
        AssetClass::create($data);

        return redirect()->route('classes.index')->with('success', 'AssetClass created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $asset_class = AssetClass::findOrFail($id);
        return Inertia::render('asset_classes/show', [
            'asset_class' => $asset_class,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $asset_class = AssetClass::findOrFail($id);
        return Inertia::render('asset_classes/edit', [
            'asset_class' => $asset_class,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'code' => 'required|string|unique:asset_classes,code,'.$id.'|max:10',
            'group_id' => 'required|numeric|not_in:0',
            'description' => 'nullable|string',
        ],
        [
            'group_id.not_in' => 'The group field is required.',
        ]);

        $data['code'] = strtoupper(str_replace(' ', '', $data['code']));
        $asset_class = AssetClass::findOrFail($id);
        $asset_class->update($data);

        return redirect()->route('classes.index')->with('success', 'AssetClass updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $asset_class = AssetClass::findOrFail($id);
        $asset_class->delete();

        return redirect()->route('classes.index')->with('success', 'AssetClass deleted successfully.');
    }

    public function getByGroup($groupId)
    {
        return response()->json(
            AssetClass::where('group_id', $groupId)->get()
        );
    }
}
