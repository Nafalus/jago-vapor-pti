<?php

namespace App\Http\Middleware;

use App\Models\Cart;
use App\Models\CategoryProduct;
use App\Models\Transaction;
use Illuminate\Foundation\Inspiring;
use Illuminate\Http\Request;
use Inertia\Middleware;
use Tighten\Ziggy\Ziggy;

class HandleInertiaRequests extends Middleware
{
    /**
     * The root template that's loaded on the first page visit.
     *
     * @see https://inertiajs.com/server-side-setup#root-template
     *
     * @var string
     */
    protected $rootView = 'app';

    /**
     * Determines the current asset version.
     *
     * @see https://inertiajs.com/asset-versioning
     */
    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Define the props that are shared by default.
     *
     * @see https://inertiajs.com/shared-data
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        [$message, $author] = str(Inspiring::quotes()->random())->explode('-');

        return [
            ...parent::share($request),
            'name' => config('app.name'),
            'quote' => ['message' => trim($message), 'author' => trim($author)],
            'auth' => [
                'user' => $request->user(),
            ],
            'flash' => [
                'error' => fn() => $request->session()->get('error'),
                'success' => fn() => $request->session()->get('success'),
                'transaction_id' => fn() => $request->session()->get('transaction_id'),
            ],
            'ziggy' => fn(): array => [
                ...(new Ziggy)->toArray(),
                'location' => $request->url(),
            ],
            'sidebarOpen' => ! $request->hasCookie('sidebar_state') || $request->cookie('sidebar_state') === 'true',
            'categoriesProduct' => fn() => CategoryProduct::orderBy('name', 'asc')->get(),
            'cartCount' => fn() => $request->user() ? Cart::where('user_id', $request->user()->id)->count() : 0,
            'unreadCount' => Transaction::where('is_read', false)->count(),
            'unreadTransactions' => Transaction::where('is_read', false)
                ->orderBy('created_at', 'desc')
                ->take(5)
                ->get(['id', 'code', 'created_at']),
        ];
    }
}
