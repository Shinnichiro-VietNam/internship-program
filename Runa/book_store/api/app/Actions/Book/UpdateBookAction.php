<?php

namespace App\Actions\Book;

use App\Models\Book;

final class UpdateBookAction
{
    public function handle(Book $book, array $data): Book
    {
        $book->update($data);

        return $book;
    }
}
