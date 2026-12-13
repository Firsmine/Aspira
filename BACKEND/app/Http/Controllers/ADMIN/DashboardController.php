<?php

namespace App\Http\Controllers\ADMIN;

use App\Http\Controllers\Controller;
use App\Models\Aspiration;
use App\Models\AspirationIdentity;
use App\Models\Category;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(){
        $aspirationTotal = Aspiration::count();

        $statusStatistics = Aspiration::query()
            ->selectRaw('status, COUNT(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        $categoryStatistics = Category::query()
            ->withCount('aspirations')
            ->orderBy('name')
            ->get()
            ->map(function ($category) {
                return [
                    'category_id' => $category->id,
                    'category_name' => $category->name,
                    'total' => $category->aspirations_count,
                ];
            });

        return response()->json([
            'status' => 'success',
            'message' => 'Dashboard summary retrieved successfully.',
            'data' => [
                'aspiration_total' => $aspirationTotal,
                'statuses' => [
                    'submitted' => $statusStatistics->get('submitted', 0),
                    'under_review' => $statusStatistics->get('under_review', 0),
                    'in_progress' => $statusStatistics->get('in_progress', 0),
                    'resolved' => $statusStatistics->get('resolved', 0),
                    'rejected' => $statusStatistics->get('rejected', 0),
                ],
                'categories' => $categoryStatistics,
            ],
        ]);
    }
}
