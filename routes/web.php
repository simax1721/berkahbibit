<?php

use App\Http\Controllers\Admin\FrondController as AdminFrondController;
use App\Http\Controllers\Admin\ProductController as AdminProductController;
use App\Http\Controllers\Admin\OrderController as AdminOrderController;
use App\Http\Controllers\Frontend\CheckoutController;
use App\Http\Controllers\Frontend\HomeController;
use App\Http\Controllers\Frontend\MidtransController;
use App\Http\Controllers\Frontend\OrderController;
use App\Http\Controllers\Frontend\PaymentController;
use App\Http\Controllers\Frontend\ProductController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
|
| Here is where you can register web routes for your application. These
| routes are loaded by the RouteServiceProvider within a group which
| contains the "web" middleware group. Now create something great!
|
*/

// Route::get('/', function () {
//     return Inertia::render('Welcome', [
//         'canLogin' => Route::has('login'),
//         'canRegister' => Route::has('register'),
//         'laravelVersion' => Application::VERSION,
//         'phpVersion' => PHP_VERSION,
//     ]);
// });

Route::auto('/', HomeController::class);
Route::auto('/product', ProductController::class);

Route::middleware('auth')->group(function () {
    Route::auto('/checkout', CheckoutController::class);

    Route::auto('/payment', PaymentController::class);
    Route::auto('/orders', OrderController::class);
    Route::auto('/midtrans', MidtransController::class);
});

// Route::middleware('auth')->get('/payment/{id}', function ($id) {
//     $order = \App\Models\Order::findOrFail($id);

//     return Inertia::render('Frontend/Payment', [
//         'order' => $order,
//         'clientKey' => config('services.midtrans.client_key')
//     ]);
// });

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

Route::prefix('admin')->name('admin.')->group(function () {

    Route::auto('/', AdminFrondController::class);
    
    Route::middleware('auth:admin')->group(function () {
        Route::auto('/products', AdminProductController::class);
        Route::auto('/orders', AdminOrderController::class);
    });
    
    
    // LOGIN
    // Route::get('/login', [AuthController::class, 'login'])->name('login');
    // Route::post('/login', [AuthController::class, 'loginPost']);

    // // PROTECTED
    // Route::middleware('auth:admin')->group(function () {
    //     Route::get('/dashboard', [AuthController::class, 'dashboard'])->name('dashboard');

    //     Route::post('/logout', [AuthController::class, 'logout'])->name('logout');
    // });
});

require __DIR__.'/auth.php';
