<?php

use App\Http\Controllers\AssetClassController;
use App\Http\Controllers\AssetRegisterController;
use App\Http\Controllers\BranchController;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\GroupController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use Laravel\Fortify\Features;
use App\Http\Controllers\RoleController;
use App\Http\Controllers\UserController;
use App\Models\Group;
use SebastianBergmann\CodeCoverage\BranchAndPathCoverageNotSupportedException;

Route::get('/', [UserController::class, 'welcome'])
    ->middleware('guest')
    ->name('home');

Route::post('/login', [UserController::class, 'login'])
    ->middleware('guest')
    ->name('login.store');

Route::get('/departments/by-branch/{branch}', [DepartmentController::class, 'getByBranch']);

Route::middleware(['auth'])->group(function () {
    Route::get('/dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::resource('users', UserController::class);
    Route::resource('roles', RoleController::class);
    Route::resource('branches', BranchController::class);
    Route::resource('departments', DepartmentController::class);
    Route::resource('categories', CategoryController::class);
    Route::resource('groups', GroupController::class);
    Route::resource('classes', AssetClassController::class);
    Route::resource('registers', AssetRegisterController::class);
    Route::get('/registers/create', [AssetRegisterController::class, 'create'])->name('registers.create');
    Route::get('/classes/by-group/{group}', [AssetClassController::class, 'getByGroup']);
    Route::get('/classes/by-category/{category}', [GroupController::class, 'getByCategory']);

});


require __DIR__.'/settings.php';
