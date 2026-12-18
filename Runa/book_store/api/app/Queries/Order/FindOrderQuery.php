<?php

namespace App\Queries\Order;

use App\Models\Order;

final class FindOrderQuery
{
    public function handle(int $id): ?Order
    {
        return Order::query()->with(['user', 'items.book'])->find($id);
    }
}