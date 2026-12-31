<?php


namespace App\Http\Resources\Book;


use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class BookResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'title' => $this->title,
            'author' => $this->author,
            'price' => $this->price,
            'stock_qty' => $this->stock_qty,
            'published_year' => $this->published_year,
            'rating' => (float) $this->rating,
            'cover_url' => $this->cover_path ? Storage::disk('public')->url($this->cover_path) : null,
            'is_active' => $this->is_active,
        ];
    }
}