<?php

use App\Http\Controllers\ADMIN\AspirationController as ADMINAspirationController;
use App\Http\Controllers\ADMIN\AspirationResponseController;
use App\Http\Controllers\ADMIN\DashboardController;
use App\Http\Controllers\AspirationController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\CategoryController;

Route::post('auth/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function(){
    Route::prefix('auth')->group(function(){
        Route::post('logout', [AuthController::class, 'logout']);
        Route::get('profile', [AuthController::class, 'profile']);
    });
    Route::prefix('admin')->group(function () {
        Route::get('/dashboard', [DashboardController::class, 'index']);
        Route::get('/aspirations', [ADMINAspirationController::class, 'index']);
        Route::get('/aspirations/{id}', [ADMINAspirationController::class, 'show']);
        Route::patch('/aspirations/{id}/status', [ADMINAspirationController::class,'updateStatus']);
        Route::get('/aspirations/{id}/history', [ADMINAspirationController::class, 'history']);
        Route::post('/aspirations/{id}/responses', [AspirationResponseController::class, 'store']);
    });
});

Route::get('categories', [CategoryController::class, 'index']);
Route::post('/aspirations', [AspirationController::class,'store']);
Route::post('/aspirations/track', [AspirationController::class,'track']);

