<?php

namespace App\Http\Resources\Order;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class OrderResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'status' => $this->status->value,
            'created_at' => $this->created_at,
            'total' => $this->items->sum(
                fn ($item) => $item->unit_price * $item->quantity
            ),
            'user' => [
                'id' => $this->user->id,
                'name' => $this->user->name,
                'email' => $this->user->email,
            ],
            'items' => $this->items->map(fn ($item) => [
                'book_id' => $item->book_id,
                'title' => $item->book->title,
                'quantity' => $item->quantity,
                'unit_price' => $item->unit_price,
                'line_total' => $item->unit_price * $item->quantity,
            ])->all(),
        ];
    }
}