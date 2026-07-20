<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Enquiries;
use Illuminate\Support\Facades\Mail;




class EnquiryController extends Controller
{
    public function store(Request $request)
    {
        $validate = $request->validate([
            'name' => 'required',
            'email' => 'required|email',
            'phone' => 'required',
            'message' => 'required',
            'source' => 'nullable|string',
        ]);

        // Default to 'contact_form' if not supplied by frontend
        $validate['source'] = $validate['source'] ?? 'contact_form';

        $emailContent = "You have received a new enquiry:\n\n" .
                        "Name: " . $validate['name'] . "\n" .
                        "Email: " . $validate['email'] . "\n" .
                        "Phone: " . $validate['phone'] . "\n" .
                        "Source: " . $validate['source'] . "\n\n" .
                        "Message:\n" . $validate['message'] . "\n";

        Mail::raw($emailContent, function ($message) {
            $message->to(env('ADMIN_EMAIL', 'admin@infoiga.com'))
                    ->subject('New Enquiry Received');
        });

        Enquiries::create($validate);
        return redirect()->route('home');
    }
}



