<?php

namespace Database\Seeders;

use App\Models\Chat;
use App\Models\Message;
use Illuminate\Database\Seeder;

class ChatSeeder extends Seeder
{
    public function run(): void
    {
        // ==========================================
        // ГРУППОВЫЕ ЧАТЫ (3 штуки)
        // ==========================================

        // Группа 1: Frontend & Backend Team
        $group1 = Chat::create(['is_group' => true, 'name' => 'Laravel & React Core', 'chat_avatar' => 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=500&h=500&q=80']);
        $group1->users()->attach([1, 2, 3, 4, 6]);

        Message::create(['chat_id' => $group1->id, 'sender_id' => 2, 'text' => 'Hey team! How is the API integration going?']);
        Message::create(['chat_id' => $group1->id, 'sender_id' => 1, 'text' => 'Just finished with Chat and Message seeders!']);
        Message::create(['chat_id' => $group1->id, 'sender_id' => 3, 'text' => 'Great, I will hook up React components now.']);
        Message::create(['chat_id' => $group1->id, 'sender_id' => 4, 'text' => 'Figma designs are updated for chat bubbles!']);
        Message::create(['chat_id' => $group1->id, 'sender_id' => 6, 'text' => 'Nice work everyone! 🔥']);

        // Группа 2: Флудилка / Мемы
        $group2 = Chat::create(['is_group' => true, 'name' => 'Coffee & Random Talk ☕', 'chat_avatar' => 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=500&h=500&q=80']);
        $group2->users()->attach([1, 5, 8, 9, 10]);

        Message::create(['chat_id' => $group2->id, 'sender_id' => 5, 'text' => 'That is what she said!']);
        Message::create(['chat_id' => $group2->id, 'sender_id' => 9, 'text' => 'Who bought all the donuts in the kitchen?']);
        Message::create(['chat_id' => $group2->id, 'sender_id' => 1, 'text' => 'Not me, I was refactoring PHP code all morning.']);
        Message::create(['chat_id' => $group2->id, 'sender_id' => 8, 'text' => 'Anyone up for lunch at 1 PM?']);
        Message::create(['chat_id' => $group2->id, 'sender_id' => 10, 'text' => 'Count me in! 🍕']);

        // Группа 3: Проджект-менеджмент
        $group3 = Chat::create(['is_group' => true, 'name' => 'Project Launch 2026 🚀']);
        $group3->users()->attach([1, 2, 5, 7]);

        Message::create(['chat_id' => $group3->id, 'sender_id' => 7, 'text' => 'We need to deploy to staging environment tomorrow.']);
        Message::create(['chat_id' => $group3->id, 'sender_id' => 5, 'text' => 'ASAP as possible!']);
        Message::create(['chat_id' => $group3->id, 'sender_id' => 1, 'text' => 'Docker & Sail environment is stable. We are ready.']);

        // ==========================================
        // ЛИЧНЫЕ ЧАТЫ С ЮЗЕРОМ №1 (7 штук)
        // ==========================================

        // Личка 1: Jacob
        $d1 = Chat::create(['is_group' => false]);
        $d1->users()->attach([1, 2]);
        Message::create(['chat_id' => $d1->id, 'sender_id' => 2, 'text' => 'Are we still meeting at 3 PM?']);
        Message::create(['chat_id' => $d1->id, 'sender_id' => 1, 'text' => 'Yeah, see you then!']);
        Message::create(['chat_id' => $d1->id, 'sender_id' => 2, 'text' => 'Bring the design system docs with you.']);

        // Личка 2: Sarah
        $d2 = Chat::create(['is_group' => false]);
        $d2->users()->attach([1, 4]);
        Message::create(['chat_id' => $d2->id, 'sender_id' => 4, 'text' => 'Please check the design mockups in Figma.']);
        Message::create(['chat_id' => $d2->id, 'sender_id' => 1, 'text' => 'Looking at them right now. Dark mode UI looks amazing!']);

        // Личка 3: Michael
        $d3 = Chat::create(['is_group' => false]);
        $d3->users()->attach([1, 5]);
        Message::create(['chat_id' => $d3->id, 'sender_id' => 5, 'text' => 'I need the quarterly reports on my desk.']);
        Message::create(['chat_id' => $d3->id, 'sender_id' => 1, 'text' => 'Wrong chat, Michael... I am a developer.']);
        Message::create(['chat_id' => $d3->id, 'sender_id' => 5, 'text' => 'Oh right. Carry on then!']);

        // Личка 4: Emma
        $d4 = Chat::create(['is_group' => false]);
        $d4->users()->attach([1, 6]);
        Message::create(['chat_id' => $d4->id, 'sender_id' => 6, 'text' => 'Hey! Did you review my React TypeScript PR?']);
        Message::create(['chat_id' => $d4->id, 'sender_id' => 1, 'text' => 'Approved! Nice usage of custom hooks.']);

        // Личка 5: Jessica
        $d5 = Chat::create(['is_group' => false]);
        $d5->users()->attach([1, 8]);
        Message::create(['chat_id' => $d5->id, 'sender_id' => 8, 'text' => 'Can you help me with Axios Interceptors?']);
        Message::create(['chat_id' => $d5->id, 'sender_id' => 1, 'text' => 'Sure! Check `http.ts` in the repo.']);

        // Личка 6: Robert
        $d6 = Chat::create(['is_group' => false]);
        $d6->users()->attach([1, 9]);
        Message::create(['chat_id' => $d6->id, 'sender_id' => 9, 'text' => 'I am Iron Man.']);
        Message::create(['chat_id' => $d6->id, 'sender_id' => 1, 'text' => 'And I am a Laravel Developer.']);

        // Личка 7: Taylor
        $d7 = Chat::create(['is_group' => false]);
        $d7->users()->attach([1, 10]);
        Message::create(['chat_id' => $d7->id, 'sender_id' => 10, 'text' => 'Ready for the evening online concert?']);
        Message::create(['chat_id' => $d7->id, 'sender_id' => 1, 'text' => 'Always ready! 🎵']);
    }
}
