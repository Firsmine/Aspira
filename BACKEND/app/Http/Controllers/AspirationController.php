<?php

namespace App\Http\Controllers;

use App\Models\Aspiration;
use App\Models\AspirationAccessToken;
use App\Models\AspirationIdentity;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AspirationController extends Controller
{
    // for normal user, not admin

    // create aspiration, can be anonymous or no
    public function store(Request $request){
        $validated = $request->validate([
            'category_id'=>'required|integer|exists:categories,id',
            'title'=>'required|string|max:255',
            'description'=>'required|string',
            'identity_type'=>'required|in:anonymous,identified',
            'sender_name'=>'required_if:identity_type,identified|nullable|string|max:255',
            'sender_class'=>'required_if:identity_type,identified|nullable|string|max:100',
            'contact'=>'required_if:identity_type,identified|nullable|string|max:255'
        ]);
        $categoryExists = Category::where('id', $request->category_id)->where('is_active', true)->exists();
        if (!$categoryExists){
            return response()->json([
                'status'=>'error',
                'message'=>'Selected category is unavailable'
            ], 422);
        }

        do {
            $trackingCode = 'ASP-' . now()->format('Ymd')
                . '-' . Str::upper(Str::random(6));
        } while (
            Aspiration::where('tracking_code', $trackingCode)->exists()
        );
        $plainToken = Str::random(64);
        $tokenHash = Hash::make($plainToken);

        $aspiration = DB::transaction(function () use ($validated, $trackingCode, $tokenHash){
            $aspiration = Aspiration::create([
                'category_id' => $validated['category_id'],
                'tracking_code' => $trackingCode,
                'title' => $validated['title'],
                'description' => $validated['description'],
                'identity_type' => $validated['identity_type'],
                'status' => 'submitted',
                'rejection_reason' => null,
                'submitted_at' => now(),
            ]);
            if ($validated['identity_type'] === 'identified') {
                AspirationIdentity::create([
                    'aspiration_id' => $aspiration->id,
                    'sender_name' => $validated['sender_name'],
                    'sender_class' => $validated['sender_class'],
                    'contact' => $validated['contact'] ?? null,
                ]);
            }
            AspirationAccessToken::create([
                'aspiration_id' => $aspiration->id,
                'token_hash' => $tokenHash,
            ]);
            $aspiration->statusHistories()->create([
                'changed_by' => null,
                'old_status' => null,
                'new_status' => 'submitted',
                'note' => 'Aspirasi berhasil dikirim.',
            ]);
            return $aspiration;
        });
        return response()->json([
            'status' => 'success',
            'message' => 'Aspiration submitted successfully.',
            'data' => [
                'aspiration' => $aspiration,
                'tracking_code' => $trackingCode,
                'access_token' => $plainToken,
            ],
        ], 201);
    }

    // to track our aspiration with the tracking_code and access_token
    public function track(Request $request){
        $validated = $request->validate([
            'tracking_code'=>'required|string',
            'access_token'=>'required|string|exists:aspiration_access_tokens,token_hash'
        ]);
        $aspiration = Aspiration::with([
            'category',
            'statusHistories',
            'responses',
        ])
            ->where('tracking_code', $validated['tracking_code'])
            ->first();

        if (!$aspiration) {
            return response()->json([
                'status' => 'error',
                'message' => 'Invalid tracking credentials.',
            ], 404);
        }

        $accessToken = $aspiration->accessToken;
        if (
            !$accessToken ||
            !Hash::check(
                $validated['access_token'],
                $accessToken->token_hash
            )
        ) {
            return response()->json([
                'status' => 'error',
                'message' => 'Invalid tracking credentials.',
            ], 404);
        }
        return response()->json([
            'status' => 'success',
            'message' => 'Aspiration retrieved successfully.',
            'data' => [
                'aspiration' => [
                    'tracking_code' => $aspiration->tracking_code,
                    'title' => $aspiration->title,
                    'description' => $aspiration->description,
                    'category' => $aspiration->category,
                    'status' => $aspiration->status,
                    'submitted_at' => $aspiration->submitted_at,
                    'history' => $aspiration->statusHistories,
                    'responses' => $aspiration->responses,
                ],
            ],
        ]);
    }
}
