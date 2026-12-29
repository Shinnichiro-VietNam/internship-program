<?php

namespace App\Actions\Book;

use App\Models\Book;
use Illuminate\Http\UploadedFile;

final class CreateBookAction
{
    public function handle(array $data): Book
    {
        $cover = $data['cover'] ?? null;
        unset($data['cover']);

        if ($cover instanceof UploadedFile) {
            $data['cover_path'] = $cover->store('covers', 'public');
        }
        return Book::create($data);
    }
}