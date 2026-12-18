<?php

namespace App\Http\Controllers;

use App\Http\Resources\PaginationResource;
use Illuminate\Http\Request;
use App\Actions\Order\CreateOrderAction;
use App\Http\Requests\Order\StoreOrderRequest;
use App\Http\Resources\Order\OrderResource;
use App\Http\Responses\ResponseData;
use App\Models\Order;
use App\Queries\Order\FindOrderQuery;
use App\Queries\Order\ListOrdersQuery;

class OrderController extends Controller
{
    public function index(Request $request, ListOrdersQuery $query): ResponseData
    {
        $this->authorize('viewAny', Order::class);
        $orders = $query->paginate($request, $request->user());
        return $this->httpOk(
            (new PaginationResource($orders, OrderResource::class))->resolve()
        );
    }

    public function show(int $order, FindOrderQuery $query): ResponseData
    {
        $found = $query->handle($order);

        if ($found === null) {
            abort(404);
        }

        $this->authorize('view', $found);

        return $this->httpOk(new OrderResource($found));
    }

    public function store(StoreOrderRequest $request, CreateOrderAction $action): ResponseData
    {
        $this->authorize('create', Order::class);

        $order = $action->handle($request->user(), $request->validated());

        return $this->httpCreated(new OrderResource($order));
    }
}