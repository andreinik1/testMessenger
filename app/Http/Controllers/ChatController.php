<?php

namespace App\Http\Controllers;

use App\Models\Chat;
use App\Models\User;
use Illuminate\Http\Request;

class ChatController extends Controller
{
    public function index()
    {
        $userId = 1;
        $currUsers = User::find($userId)->chats()
            ->with([
                'users:id,name,avatar_url,is_online',
                'latest_message',
            ])
            ->get();

        return response()->json($currUsers);
    }

    public function storeDirect(Request $request)
    {
        $userId = 1;

        $request->validate([
            'recipient_id' => 'required|exists:users,id',
        ]);

        $recipientId = $request->input('recipient_id');

        $existingChat = Chat::where('is_group', false)
            ->whereHas('users', function ($query) use ($userId) {
                $query->where('users.id', $userId);
            })
            ->whereHas('users', function ($q) use ($recipientId) {
                $q->where('users.id', $recipientId);
            })->first();

        if ($existingChat) {
            return response()->json($existingChat->load('users:id,name,avatar_url,is_online'));
        } else {
            $newChat = Chat::create(['is_group' => false]);
            $newChat->users()->attach([$userId, $recipientId]);
            return response()->json($newChat->load('users:id,name,avatar_url,is_online'), 201);
        }
    }
}
