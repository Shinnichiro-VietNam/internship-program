<?php

namespace App\Queries\Order;

use App\Models\Order;
use App\Models\User;
use Illuminate\Database\Eloquent\Collection;

final class ListOrdersQuery
{
    public function handle(User $user): Collection
    {
        $query = Order::query()->with(['user', 'items.book'])->latest('id');

        if (! $user->isAdmin()) {
            $query->where('user_id', $user->id);
        }

        return $query->get();
    }
}