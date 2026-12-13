<?php

namespace App\Http\Controllers\ADMIN;

use App\Http\Controllers\Controller;
use App\Models\Aspiration;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\Rule;

class AspirationController extends Controller
{
    public function index(Request $request){
        $query = Aspiration::with('category');

        if ($request->filled('status')) {
            $query->where('status', $request->status);
        }
        if ($request->filled('category_id')) {
            $query->where('category_id', $request->category_id);
        }
        if ($request->filled('search')) {
            $search = $request->search;
            $query->where(function ($q) use ($search) {
                $q->where('title', 'like', "%{$search}%")
                    ->orWhere('description', 'like', "%{$search}%")
                    ->orWhere('tracking_code', 'like', "%{$search}%");
            });
        }

        $aspirations = $query
            ->latest('submitted_at')
            ->paginate(10);

        return response()->json([
            'status' => 'success',
            'message' => 'Aspirations retrieved successfully.',
            'data' => $aspirations,
        ]);
    }

    public function show($id){
        $aspiration = Aspiration::with([
            'category',
            'identity',
            'responses.admin',
            'statusHistories.admin',
        ])->findOrFail($id);

        return response()->json([
            'status' => 'success',
            'message' => 'Aspiration detail retrieved successfully.',
            'data' => $aspiration,
        ]);
    }

    public function updateStatus(Request $request, $id){
        $validated = $request->validate([
            'status' => [
                'required',
                Rule::in([
                    'under_review',
                    'in_progress',
                    'resolved',
                    'rejected',
                    'submitted',
                ]),
            ],
            'note' => 'nullable|string|max:1000',
            'rejection_reason' => 'required_if:status,rejected|nullable|string|max:1000',
        ]);
        $aspiration = Aspiration::findOrFail($id);
        $allowedTransitions = [
            'submitted' => ['under_review'],
            'under_review' => [
                'in_progress',
                'resolved',
                'rejected',
            ],
            'in_progress' => [
                'resolved',
                'under_review',
                'rejected',
            ],
            'resolved' => ['under_review'],
            'rejected' => ['under_review'],
        ];
        $newStatus = $validated['status'];
        $currentStatus = $aspiration->status;
        if (
            !in_array(
                $newStatus,
                $allowedTransitions[$currentStatus] ?? [],
                true
            )
        ) {
            return response()->json([
                'status' => 'error',
                'message' => 'Invalid status transition.',
            ], 422);
        }

        DB::transaction(function () use (
            $aspiration,
            $validated,
            $newStatus,
            $currentStatus
        ) {
            $aspiration->update([
                'status' => $newStatus,
                'rejection_reason' => $newStatus === 'rejected'
                    ? $validated['rejection_reason']
                    : null,
            ]);
            $aspiration->statusHistories()->create([
                'changed_by' => auth()->id(),
                'old_status' => $currentStatus,
                'new_status' => $newStatus,
                'note' => $validated['note'] ?? null,
            ]);
        });
        return response()->json([
            'status' => 'success',
            'message' => 'Aspiration status updated successfully.',
            'data' => $aspiration->fresh(),
        ]);
    }
    public function history($id){
        $aspiration = Aspiration::findOrFail($id);
        $history = $aspiration->statusHistories()
            ->with('admin')
            ->latest()
            ->get();
        return response()->json([
            'status' => 'success',
            'message' => 'Aspiration history retrieved successfully.',
            'data' => $history,
        ]);
    }
}
