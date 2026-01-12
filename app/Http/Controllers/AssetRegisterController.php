<?php

namespace App\Http\Controllers;

use App\Models\AssetClass;
use App\Models\AssetRegister;
use App\Models\Category;
use App\Models\Group;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Branch;
use App\Models\Department;
use App\Services\Asset\DepreciationService;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Auth;

class AssetRegisterController extends Controller
{
    public function index()
    {
        $asset_registers = AssetRegister::with('category:id,name', 'group:id,name', 'assetClass:id,name', 'branch:id,branch_name', 'department:id,department_name')->get();// Assuming you have a User model
        $categories = Category::all();
        // dd($categoryes);
        $groups = Group::all();
        $asset_classs = AssetClass::all();
        $branches = Branch::all();
        $departments = Department::all();
        return Inertia::render('asset_registers/index', [
            'asset_registers' => $asset_registers,
            'groups' => $groups,
            'categoryes' => $categories,
            'asset_classs' => $asset_classs,
            'branches' => $branches,
            'departments' => $departments,
        ]);
    }

    public function create()
    {
        // This tells Inertia to render the React component at resources/js/Pages/registers/Create.tsx
        return Inertia::render('asset_registers/create', [
            'categories' => Category::all(),
            'groups' => Group::all(),
            'asset_classes' => AssetClass::all(),
            'branches' => Branch::all(),
            'departments' => Department::all(),
        ]);
    }

    public function store(Request $request, DepreciationService $depreciationService)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'purchase_date' => 'required|date',
            'acquisition_date' => 'required|date',
            'condition' => 'required|string',
            'quantity' => 'required|numeric',
            'unit_cost' => 'required|numeric',
            'total_cost' => 'required|numeric',
            'depreciation_rate' => 'required|numeric',
            'useful_life' => 'required|numeric',
            'category_id' => 'required|integer',
            'group_id' => 'required|integer',
            'asset_class_id' => 'required|integer',
            'branch_id' => 'required|integer',
            'department_id' => 'nullable|integer',
            'remark' => 'nullable|string',
        ], [
            'category_id.required' => 'Category is required.',
            'group_id.required' => 'Group is required.',
            'asset_class_id.required' => 'Asset Class is required.',
            'branch_id.required' => 'Branch is required.',
        ]);

        // Normalize department_id
        $data['department_id'] = $data['department_id'] ?? 0;

        /*
        |--------------------------------------------------------------------------
        | 1. Generate Identity Code
        |--------------------------------------------------------------------------
        */
        $nextNumber = (AssetRegister::max('id') ?? 0) + 1;
        $identityCode = str_pad($nextNumber, 5, '0', STR_PAD_LEFT);

        /*
        |--------------------------------------------------------------------------
        | 2. Load Codes
        |--------------------------------------------------------------------------
        */
        $category = Category::findOrFail($data['category_id']);
        $group    = Group::findOrFail($data['group_id']);
        $class    = AssetClass::findOrFail($data['asset_class_id']);

        /*
        |--------------------------------------------------------------------------
        | 3. Build Asset Code
        |--------------------------------------------------------------------------
        */
        $assetCode = "{$category->code}-{$group->code}-{$class->code}-{$identityCode}";

        /*
        |--------------------------------------------------------------------------
        | 4. Merge Generated Fields
        |--------------------------------------------------------------------------
        */
        $data['identity_code'] = $identityCode;
        $data['asset_code']    = $assetCode;
        $data['created_by']    = Auth::id() ?? 0; // Default to 1 if no auth user
        $data['updated_by']    = Auth::id() ?? 0; // Default to 1 if no auth user

        /*
        |--------------------------------------------------------------------------
        | 5. Save Asset + Depreciation Schedule (Atomic)
        |--------------------------------------------------------------------------
        */
        DB::transaction(function () use ($data, $depreciationService) {

            $asset = AssetRegister::create($data);

            $schedule = $depreciationService->generateSchedule($asset);

            $asset->depreciationSchedules()->createMany($schedule);
        });

        /*
        |--------------------------------------------------------------------------
        | 6. Redirect with Flash
        |--------------------------------------------------------------------------
        */
        return redirect()
            ->route('registers.create')
            ->with('success', [
                'message' => 'Asset created successfully.',
                'asset_code' => $assetCode,
            ]);
    }

    public function destroy(int $id) // or string if needed
    {
        $asset_register = AssetRegister::findOrFail($id);
        $asset_register->delete();

        return redirect()->route('registers.index')->with('success', 'Asset Register deleted successfully.');
    }
}
