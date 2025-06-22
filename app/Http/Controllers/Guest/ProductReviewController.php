<?php

namespace App\Http\Controllers\Guest;

use App\Http\Controllers\Controller;
use App\Models\ProductReview;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use FFMpeg\FFMpeg;
use FFMpeg\Format\Video\X264;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\File;

class ProductReviewController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        //
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'product_id' => 'required|exists:products,id',
            'transaction_id' => 'required|exists:transactions,id',
            'rating' => 'required|integer|min:1|max:5',
            'review' => 'required|string|max:2000',
            'media.*' => 'nullable|file|mimes:jpg,jpeg,png,mp4,mov|max:20480',
        ]);

        $review = ProductReview::create([
            'user_id' => Auth::user()->id,
            'product_id' => $validated['product_id'],
            'transaction_id' => $validated['transaction_id'],
            'rating' => $validated['rating'],
            'review' => $validated['review'],
        ]);

        // *** Pastikan folder storage/app/public/review_media ada ***
        $reviewMediaPath = storage_path('app/public/review_media');
        if (!File::isDirectory($reviewMediaPath)) {
            File::makeDirectory($reviewMediaPath, 0755, true);
        }

        if ($request->hasFile('media')) {
            foreach ($request->file('media') as $file) {
                $type = str_starts_with($file->getMimeType(), 'video') ? 'video' : 'image';

                if ($type === 'video') {
                    $ffmpeg = FFMpeg::create();
                    $tmpPath = $file->getPathname();

                    $outputName = uniqid() . '.mp4';
                    $outputPath = storage_path('app/public/review_media/' . $outputName);

                    $format = (new X264())->setKiloBitrate(1200)
                        ->setAudioCodec('aac');
                    $format->setAdditionalParameters([
                        '-profile:v',
                        'baseline',
                        '-level',
                        '3.0',
                        '-pix_fmt',
                        'yuv420p',
                        '-movflags',
                        '+faststart'
                    ]);

                    $video = $ffmpeg->open($tmpPath);
                    $video->save($format, $outputPath);

                    $dbPath = 'review_media/' . $outputName;
                } else {
                    $dbPath = $file->store('review_media', 'public');
                }

                $review->media()->create([
                    'type' => $type,
                    'path' => $dbPath,
                ]);
            }
        }

        return back()->with('success', 'Ulasan berhasil dikirim!');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
