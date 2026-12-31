<?php

namespace App\Actions\Order;

use App\Enums\OrderStatus;
use App\Models\Order;
use App\Models\Book;
use App\Models\User;
use App\Models\OrderItem;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

final class CreateOrderAction
{
    public function handle(User $user, array $data): Order
    {
        $order = DB::transaction(function () use ($user, $data) {
            $order = Order::create([
                'user_id' => $user->id,
                'status' => OrderStatus::Pending,
            ]);
            foreach ($data['items'] as $item) {
                $book = Book::query()
                    ->whereKey($item['book_id'])
                    ->lockForUpdate()
                    ->first();
                if ($book === null) {
                    throw ValidationException::withMessages([
                        'items' => 'One of the selected books does not exist.',
                    ]);
                }
                if ($book === null || ! $book->is_active) {
                    throw ValidationException::withMessages([
                        'items' => 'One of the selected books is not available.',
                    ]);
                }
                if ($item['quantity'] > $book->stock_qty) {
                    throw ValidationException::withMessages([
                        'items' => "Not enough stock for {$book->title}.",
                    ]);
                }
                $book->decrement('stock_qty', $item['quantity']);
                OrderItem::create([
                    'order_id' => $order->id,
                    'book_id' => $book->id,
                    'quantity' => $item['quantity'],
                    'unit_price' => $book->price,
                ]);
            }
            return $order->load(['user', 'items.book']);
        });
        return $order;
    }
}
