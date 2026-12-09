<?php

namespace App\Actions\Book;

use App\Models\Book;

final class CreateBookAction
{
    public function handle(array $data): Book
    {
        return Book::create($data);
    }
}