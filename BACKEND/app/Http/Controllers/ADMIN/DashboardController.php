<?php

namespace App\Http\Controllers\ADMIN;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(){
        // get the statistic
        // Total aspirasi = aspirations
        // Menunggu ditinjau = aspirations.status = submitted
        // Sedang diproses = aspirations.status = in_progress
        // Selesai = aspirations.status = resolved
        // Ditolak = aspirations.status = rejected
        // Aspirasi per kategori = Relasi categories dan aspirations
    }
}
