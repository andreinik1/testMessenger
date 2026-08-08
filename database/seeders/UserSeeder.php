<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        $users = [
            [
                'id' => 1,
                'name' => 'John Doe (Мы)',
                'email' => 'john@example.com',
                'password' => Hash::make('password'),
                'avatar_url' => 'https://i.pravatar.cc/150?img=11',
                'is_online' => true,
            ],
            [
                'id' => 2,
                'name' => 'Jacob Jones',
                'email' => 'jacob@example.com',
                'password' => Hash::make('password'),
                'is_online' => true,
            ],
            [
                'id' => 3,
                'name' => 'Alex Rivera',
                'email' => 'alex@example.com',
                'password' => Hash::make('password'),
                'avatar_url' => 'https://i.pravatar.cc/150?img=13',
                'is_online' => false,
            ],
            [
                'id' => 4,
                'name' => 'Sarah Connor',
                'email' => 'sarah@example.com',
                'password' => Hash::make('password'),
                'avatar_url' => 'https://i.pravatar.cc/150?img=14',
                'is_online' => false,
            ],
            [
                'id' => 5,
                'name' => 'Michael Scott',
                'email' => 'michael@example.com',
                'password' => Hash::make('password'),
                'avatar_url' => 'https://i.pravatar.cc/150?img=15',
                'is_online' => true,
            ],
            [
                'id' => 6,
                'name' => 'Emma Watson',
                'email' => 'emma@example.com',
                'password' => Hash::make('password'),
                'avatar_url' => 'https://i.pravatar.cc/150?img=16',
                'is_online' => true,
            ],
            [
                'id' => 7,
                'name' => 'David Beckham',
                'email' => 'david@example.com',
                'password' => Hash::make('password'),
                'avatar_url' => 'https://i.pravatar.cc/150?img=17',
                'is_online' => false,
            ],
            [
                'id' => 8,
                'name' => 'Jessica Alba',
                'email' => 'jessica@example.com',
                'password' => Hash::make('password'),
                'avatar_url' => 'https://i.pravatar.cc/150?img=18',
                'is_online' => true,
            ],
            [
                'id' => 9,
                'name' => 'Robert Downey',
                'email' => 'robert@example.com',
                'password' => Hash::make('password'),
                'avatar_url' => 'https://i.pravatar.cc/150?img=19',
                'is_online' => false,
            ],
            [
                'id' => 10,
                'name' => 'Taylor Swift',
                'email' => 'taylor@example.com',
                'password' => Hash::make('password'),
                'avatar_url' => 'https://i.pravatar.cc/150?img=20',
                'is_online' => true,
            ],
        ];

        foreach ($users as $user) {
            User::create($user);
        }
    }
}
