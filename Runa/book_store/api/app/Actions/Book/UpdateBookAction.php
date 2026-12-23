<?php

namespace App\Actions\Book;

use App\Models\Book;
use Illuminate\Http\UploadedFile;

final class UpdateBookAction
{
    public function handle(Book $book, array $data): Book
    {
        $cover = $data['cover'] ?? null;
        unset($data['cover']);

        if ($cover instanceof UploadedFile) {
            $data['cover_path'] = $cover->store('covers', 'public');
        }
        $book->update($data);

        return $book;
    }
}
