<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;

class AspirationController extends Controller
{
    // for normal user, not admin

    // create aspiration, can be anonymous or no
    public function store(Request $request){
        //
    }

    // to track our aspiration with the tracking_code and access_token
    public function track(Request $request){
        $data = $request->validate([
            'tracking_code'=>'required|string',
            'access_token'=>'required|string'
        ]);
    }
}
