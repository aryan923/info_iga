<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Setting;

class SettingController extends Controller
{
    public function index()
    {
        $settings = [
            'site_name' => Setting::getValue('site_name', 'Info IGA'),
            'contact_email' => Setting::getValue('contact_email', 'contact@infoiga.com'),
            'contact_phone' => Setting::getValue('contact_phone', '+1 (555) 019-2834'),
            'contact_address' => Setting::getValue('contact_address', '123 Integration Way, Silicon Valley, CA'),
            'footer_text' => Setting::getValue('footer_text', '© ' . date('Y') . ' Info IGA. All rights reserved.'),
        ];

        return view('admin.crm.index', compact('settings'));
    }

    public function update(Request $request)
    {
        $keys = ['site_name', 'contact_email', 'contact_phone', 'contact_address', 'footer_text'];

        foreach ($keys as $key) {
            if ($request->has($key)) {
                Setting::setValue($key, $request->input($key));
            }
        }

        return redirect()->route('crm.index')->with('success', 'CRM settings updated successfully.');
    }
}
