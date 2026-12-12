<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Kritik dan Saran',
                'slug' => 'kritik-dan-saran',
                'description' => 'Tempat menyampaikan kritik, saran, dan masukan untuk perbaikan sekolah.',
                'is_active' => true,
            ],
            [
                'name' => 'Fasilitas Sekolah',
                'slug' => 'fasilitas-sekolah',
                'description' => 'Aspirasi mengenai fasilitas dan sarana prasarana sekolah.',
                'is_active' => true,
            ],
            [
                'name' => 'Kegiatan OSIS',
                'slug' => 'kegiatan-osis',
                'description' => 'Masukan dan ide terkait program serta kegiatan OSIS.',
                'is_active' => true,
            ],
            [
                'name' => 'Akademik',
                'slug' => 'akademik',
                'description' => 'Aspirasi terkait pembelajaran dan kegiatan akademik.',
                'is_active' => true,
            ],
            [
                'name' => 'Lingkungan Sekolah',
                'slug' => 'lingkungan-sekolah',
                'description' => 'Masukan mengenai kebersihan, kenyamanan, dan lingkungan sekolah.',
                'is_active' => true,
            ],
            [
                'name' => 'Lainnya',
                'slug' => 'lainnya',
                'description' => 'Aspirasi lain yang tidak termasuk dalam kategori yang tersedia.',
                'is_active' => true,
            ],
        ];
        foreach ($categories as $category) {
            Category::updateOrCreate(
                ['slug' => $category['slug']],
                $category
            );
        }
    }
}
