<?php

namespace App\Http\Controllers\ADMIN;

use App\Http\Controllers\Controller;
use App\Models\Aspiration;
use Illuminate\Http\Request;

class AspirationResponseController extends Controller
{
    // response aspiration
    public function store(Request $request, $id){
        $validated = $request->validate([
            'message' => 'required|string|max:5000',
        ]);
        $aspiration = Aspiration::findOrFail($id);

        $response = $aspiration->responses()->create([
            'admin_id' => auth()->id(),
            'message' => $validated['message'],
        ]);
        return response()->json([
            'status' => 'success',
            'message' => 'Response submitted successfully.',
            'data' => $response,
        ], 201);
    }
}
