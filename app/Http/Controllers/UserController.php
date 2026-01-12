<?php

namespace App\Http\Controllers;

use App\Models\User;
use App\Models\Branch;
use App\Models\Department;
use App\Models\Role;
use Inertia\Inertia;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class UserController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'username' => 'required|string',
            'password' => 'required|string',
            'role_id' => 'required|integer',
            'branch_id' => 'required|integer',
        ], [
            'role_id.required' => 'Role is required.',
            'branch_id.required' => 'Branch is required.',
        ]);

        if (empty($request->department_id)) {
            $request->merge(['department_id' => 0]);
        }
        // Check user exists first
        $user = User::where('username', $request->username)
            ->where('role_id', $request->role_id)
            ->where('branch_id', $request->branch_id)
            ->where('department_id', $request->department_id)
            ->first();

        if (! $user || ! Hash::check($request->password, $user->password)) {
            return back()->withErrors([
                'username' => 'Invalid username or password.',
            ]);
        }

        // Auth attempt
        if (! Auth::attempt([
            'username' => $request->username,
            'password' => $request->password,
            'role_id' => $request->role_id,
            'branch_id' => $request->branch_id,
            'department_id' => $request->department_id,
        ])) {
            return back()->withErrors([
                'username' => 'Invalid username or password.',
            ]);
        }

        $request->session()->regenerate();

        return redirect()->route('dashboard');
    }

    public function logout(Request $request)
    {
        Auth::logout();

        $request->session()->invalidate();
        $request->session()->regenerateToken();

        return Inertia::render('login');
    }


    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $users = User::with('branch:id,branch_name', 'role:id,name', 'department:id,department_name')->get();// Assuming you have a User model
        $branches = Branch::all();
        // dd($branches);
        $roles = Role::all();
        $departments = Department::all();
        return Inertia::render('users/index', [
            'users' => $users,
            'roles' => $roles,
            'branches' => $branches,
            'departments' => $departments,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('users/create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        // dd($request->all());
        $data = $request->validate([
                'fullname' => 'required|string',
                'username' => 'required|string|unique:Users,username',
                'role_id' => 'required|integer',
                'branch_id' => 'required|integer',
            ],
            [
                'role_id.required' => 'Role is required.',
                'branch_id.required' => 'Branch is required.',
            ]
        );

        $data['password'] = bcrypt('fpb12345'); // Default password

        // dd($data);

        User::create($data);

        return redirect()->route('users.index')->with('success', 'User created successfully.');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $user = User::findOrFail($id);
        return Inertia::render('users/show', [
            'User' => $user,
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $user = User::findOrFail($id);
        return Inertia::render('users/edit', [
            'User' => $user,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $data = $request->validate([
                'fullname' => 'required|string',
                'username' => 'required|string|unique:Users,username,'.$id,
                'role_id' => 'required|integer',
                'branch_id' => 'required|integer',
                'department_id' => 'required|integer',
            ],
            [
                'role_id.required' => 'Role is required.',
                'department_id.required' => 'Department is required.',
                'branch_id.required' => 'Branch is required.',
            ]
        );
        $user = User::findOrFail($id);
        $user->update($data);

        return redirect()->route('users.index')->with('success', 'User updated successfully.');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $user = User::findOrFail($id);
        $user->delete();

        return redirect()->route('users.index')->with('success', 'User deleted successfully.');
    }

    public function welcome()
    {
        $branches = Branch::all();
        $roles = Role::all();
        $departments = Department::all();
        return Inertia::render('welcome', [
            'roles' => $roles,
            'branches' => $branches,
            'departments' => $departments,
        ]);
    }
}
