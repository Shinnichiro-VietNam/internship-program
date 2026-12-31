<?php

namespace App\Policies;

use App\Models\Book;
use App\Models\User;


class BookPolicy
{
    /**
     * Determine whether the user can view any models.
     */
    public function viewAny(?User $user): bool
    {
        return true;
    }

    /**
     * Determine whether the user can view the model.
     */
    public function view(?User $user, Book $book): bool
    {
        return true;
    }
    public function create(User $user): bool
    {
        return $user->isAdmin();
    }

    public function update(User $user, Book $book): bool
    {
        return $user->isAdmin();
    }

    public function delete(User $user, Book $book): bool
    {
        return $user->isAdmin();
    }

    public function viewAdmin(User $user): bool
    {
        return $user->isAdmin();
    }
}
