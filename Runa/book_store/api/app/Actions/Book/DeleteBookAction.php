<?php

namespace App\Actions\Book;

use App\Models\Book;

final class DeleteBookAction
{
    public function handle(Book $book): void
    {
        $book->delete();
    }
}