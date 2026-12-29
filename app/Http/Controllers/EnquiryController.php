<?php

namespace App\Http\Controllers;

use App\Models\Enquiries;
use App\Models\Setting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;




class EnquiryController extends Controller
{
    public function store(Request $request)
    {
        $validate = $request->validate([
            'name' => 'required|string|max:255',
            'email' => 'required|email|max:255',
            'phone' => 'required|string|max:50',
            'message' => 'required|string|max:5000',
            'source' => 'nullable|string|max:100',
        ]);

        // Default to 'contact_form' if not supplied by frontend
        $validate['source'] = $validate['source'] ?? 'contact_form';

        // Always persist the enquiry first so leads are never lost if SMTP is unavailable
        Enquiries::create($validate);

        $emailContent = "You have received a new enquiry:\n\n" .
                        "Name: " . $validate['name'] . "\n" .
                        "Email: " . $validate['email'] . "\n" .
                        "Phone: " . $validate['phone'] . "\n" .
                        "Source: " . $validate['source'] . "\n\n" .
                        "Message:\n" . $validate['message'] . "\n";

        try {
            $recipient = Setting::getValue('contact_email', config('mail.from.address', 'contact@infoiga.com'));
            if (filter_var($recipient, FILTER_VALIDATE_EMAIL)) {
                Mail::raw($emailContent, function ($message) use ($recipient) {
                    $message->to($recipient)
                            ->subject('New Enquiry Received');
                });
            }
        } catch (\Throwable $e) {
            Log::warning('Enquiry notification email failed: ' . $e->getMessage());
        }

        return back()->with('success', 'Thank you! Your enquiry has been received. We will reply within 24 hours.');
    }

    public function getAllEnquiries(){

        $perPage = (int) Setting::getValue('per_page', 10);

        $enquiries = Enquiries::orderBy('id', 'desc')->paginate($perPage);

        return response()->json([
            'success' => true,
            'data' => $enquiries,
        ]);
}

public function deleteEnquiry($id){

    $enquiry = Enquiries::findOrFail($id);
    $enquiry->delete();

    return response()->json([
        'success' => true,
        'message' => 'Enquiry deleted successfully.',
    ]);


}

public function searchEnquiries(Request $request){

    $search = $request->input('search');
    $enquiries = Enquiries::where('name', 'like', "%{$search}%")
    ->orWhere('email', 'like', "%{$search}%")
    ->orWhere('phone', 'like', "%{$search}%")
    ->orWhere('message', 'like', "%{$search}%")
    ->orderBy('id', 'desc')
    ->paginate(10);

    return response()->json([
        'success' => true,
        'data' => $enquiries,
    ]);

}

}
