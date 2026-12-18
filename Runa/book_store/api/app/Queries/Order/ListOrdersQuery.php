<?php

namespace App\Queries\Order;

use App\Models\Order;
use App\Models\User;
use Illuminate\Contracts\Pagination\LengthAwarePaginator;
use Illuminate\Http\Request;

final class ListOrdersQuery
{
    public function paginate(Request $request, User $user): LengthAwarePaginator
    {
        $query = Order::query()->with(['user', 'items.book'])->latest('id');

        if (! $user->isAdmin()) {
            $query->where('user_id', $user->id);
        }

        $perPage = (int) $request->query('per_page', 15);
        $perPage = min(max($perPage, 1), 50);

        return $query->paginate($perPage);
    }
}