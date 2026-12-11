<?php

namespace App\Http\Controllers;


use App\Models\Book;
use App\Queries\Book\ListBooksQuery;
use App\Queries\Book\FindBookQuery;
use App\Http\Resources\Book\BookResource;
use App\Http\Resources\PaginationResource;
use App\Http\Responses\ResponseData;
use App\Http\Requests\Book\StoreBookRequest;
use App\Http\Requests\Book\UpdateBookRequest;
use App\Actions\Book\CreateBookAction;
use App\Actions\Book\UpdateBookAction;
use Illuminate\Http\Request;
use App\Actions\Book\DeleteBookAction;

class BookController extends Controller
{
    public function index(Request $request, ListBooksQuery $query): ResponseData
    {
        $this->authorize('viewAny', Book::class);

        $books = $query->paginate($request);

        return $this->httpOk(
            (new PaginationResource($books, BookResource::class))->resolve()
        );
    }

    public function show(int $book, FindBookQuery $query): ResponseData
    {
        $found = $query->handle($book);

        if ($found === null) {
            abort(404);
        }

        $this->authorize('view', $found);

        return $this->httpOk(new BookResource($found));
    }

    public function store(StoreBookRequest $request, CreateBookAction $create): ResponseData
    {
        $this->authorize('create', Book::class);

        $book = $create->handle($request->validated());

        return $this->httpCreated(new BookResource($book));
    }

    public function update(
        UpdateBookRequest $request,
        int $book,
        FindBookQuery $query,
        UpdateBookAction $update,
    ): ResponseData {
        $found = $query->handle($book);

        if ($found === null) {
            abort(404);
        }

        $this->authorize('update', $found);

        $updated = $update->handle($found, $request->validated());

        return $this->httpOk(new BookResource($updated));
    }

    public function destroy(
        int $book,
        FindBookQuery $query,
        DeleteBookAction $delete,
    ): ResponseData {
        $found = $query->handle($book);

        if ($found === null) {
            abort(404);
        }

        $this->authorize('delete', $found);

        $delete->handle($found);

        return $this->httpNoContent();
    }
}