<?php

namespace App\Http\Controllers;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class AuthController extends Controller
{
    public function login(Request $request){
        $request->validate([
            'username'=>'required|string|exists:users,username',
            'password'=>'required|string'
        ]);
        $user = User::where('username', $request->username)->first();
        if (!$user || !Hash::check($request->password, $user->password)){
            return response()->json([
                'status'=>'Error',
                'message'=>'Login failed. Username or password incorrect.'
            ], 402);
        }
        $token = $user->createToken('auth_token')->plainTextToken;
        return response()->json([
            'status'=>'Success',
            'message'=>'Login success',
            'data'=>array_merge($user->toArray(), ['token'=>$token])
        ], 200);
    }

    public function logout(Request $request){
        $request->user()->currentAccessToken()->delete();
        return response()->json([
            'status'=>'Success',
            'message'=>'Logout success'
        ], 200);
    }

    public function profile(Request $request){
        return response()->json([
            'status'=>'Success',
            'message'=>'Get profile success',
            'data'=>$request->user()->get()
        ], 200);
    }
}
