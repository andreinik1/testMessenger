<?php

namespace App\Http\Controllers;

use App\Models\Chat;
use Illuminate\Http\Request;
use App\Models\User;


class MessageController extends Controller
{

    public function index(Chat $chat)
    {
        $userId = 1;
        if (!($chat->users->contains($userId))) {
            return response()->json(['message' => 'Доступ закрыт'], 403);
        }

        $messages = $chat->messages()->with('sender:id,name,avatar_url')->oldest()->get();

        return response()->json($messages);
    }

    public function store(Request $request, Chat $chat)
    {
        $userId = 1;

        if (!($chat->users->contains($userId))) {
            return response()->json(['message' => 'Доступ закрыт'], 403);
        }

        $request->validate([
            'text' => 'required|string|max:1000',
        ]);

        $message = $chat->messages()->create([
            'sender_id' => $userId,
            'text' => $request->input('text'),
        ])->load('sender:id,name,avatar_url');

        return response()->json($message, 201);
    }
}
