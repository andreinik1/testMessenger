<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ChatController;
use App\Http\Controllers\MessageController;
use App\Http\Controllers\UserController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::get('/chats', [ChatController::class, 'index']);
Route::post('/chats/direct', [ChatController::class, 'storeDirect']);

Route::get('/chats/{chat}/messages', [MessageController::class, 'index']);
Route::post('/chats/{chat}/messages', [MessageController::class, 'store']);

Route::get('/users', [UserController::class, 'index']);
