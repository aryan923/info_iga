<?php

namespace App\Http\Controllers;

class PageController extends Controller
{
    public static function servicesData(): array
    {
        return [
            'website-development' => [
                'title' => 'Website Development',
                'eyebrow' => 'CORE ENGINEERING',
                'meta_description' => 'Custom high-speed websites built with Laravel, Tailwind v4, and Vite—engineered for sub-400ms loads, clean SEO, and measurable conversion.',
                'subtitle' => 'Fast, conversion-focused business websites engineered from scratch with clean code, responsive layouts, and technical SEO baked in.',
                'timeline' => '2–4 Weeks',
                'deliverables' => [
                    ['title' => 'Custom Blade + Tailwind v4 UI', 'desc' => 'Pixel-accurate obsidian or brand-matched interfaces with zero bloated page-builder overhead.'],
                    ['title' => 'Sub-400ms Performance Tuning', 'desc' => 'Pre-bundled Vite assets, route/config caching, and Core Web Vitals optimization.'],
                    ['title' => 'Technical SEO Foundation', 'desc' => 'Semantic HTML, canonical URLs, Open Graph tags, JSON-LD schema, and dynamic XML sitemaps.'],
                    ['title' => 'Lead Capture & Admin CMS', 'desc' => 'Protected enquiry routing, SMTP notifications, and an admin panel for content updates.'],
                ],
                'stack' => ['Laravel 10/11', 'PHP 8.2+', 'Tailwind CSS v4', 'Vite', 'MySQL 8'],
            ],
            'ecommerce-development' => [
                'title' => 'E-Commerce & Storefronts',
                'eyebrow' => 'COMMERCE SYSTEMS',
                'meta_description' => 'High-converting e-commerce storefronts, one-page checkouts, payment gateways, and custom SKU inventory admin systems.',
                'subtitle' => 'Storefronts and back-office inventory systems designed to reduce cart abandonment and give operators real-time order control.',
                'timeline' => '4–6 Weeks',
                'deliverables' => [
                    ['title' => 'High-Speed Catalog & Filtering', 'desc' => 'Instant category filtering, SKU variants, and clean product pages built for mobile shoppers.'],
                    ['title' => 'Frictionless Checkout & Gateways', 'desc' => 'Stripe, Razorpay, UPI, and COD workflows with automated order confirmation.'],
                    ['title' => 'Operator Admin Command Center', 'desc' => 'Live store revenue telemetry, 6-stage fulfillment pipeline, and customer directory.'],
                    ['title' => 'Inventory & Pricing Controls', 'desc' => 'Bulk status updates, draft/live states, and multi-currency display support.'],
                ],
                'stack' => ['Laravel', 'Stripe / Razorpay', 'MySQL 8', 'Redis Cache', 'Tailwind v4'],
            ],
            'mvp-ai-development' => [
                'title' => 'MVP & AI Systems',
                'eyebrow' => 'PRODUCT & AUTOMATION',
                'meta_description' => 'Rapid SaaS MVP engineering, multi-role web applications, REST APIs, and AI-powered workflow automation built for founders.',
                'subtitle' => 'Go from product concept to a production-ready web application with authentication, role permissions, APIs, and AI integrations.',
                'timeline' => '4–8 Weeks',
                'deliverables' => [
                    ['title' => 'Multi-Role Authentication & RBAC', 'desc' => 'Granular role and permission controls for admins, operators, and end customers.'],
                    ['title' => 'REST APIs & Webhook Pipelines', 'desc' => 'Clean backend architecture connecting third-party SaaS tools, CRMs, and mobile clients.'],
                    ['title' => 'AI & Workflow Automation', 'desc' => 'OpenAI-assisted triage, content workflows, and automated background job queues.'],
                    ['title' => 'Full Git Repository Ownership', 'desc' => 'Clean, documented codebase with automated Playwright E2E coverage.'],
                ],
                'stack' => ['Laravel', 'Node.js', 'Python / FastAPI', 'OpenAI API', 'PostgreSQL / MySQL'],
            ],
            'ui-ux-design' => [
                'title' => 'Interactive UI/UX & Motion',
                'eyebrow' => 'DESIGN & WEBGL CRAFT',
                'meta_description' => 'Glassmorphic UI design, GSAP + Lenis scroll choreography, and custom Three.js WebGL experiences that explain your product effortlessly.',
                'subtitle' => 'Restrained, executive-grade interfaces combining frosted glassmorphism, 60 FPS scroll reveals, and interactive Three.js visuals.',
                'timeline' => '2–3 Weeks',
                'deliverables' => [
                    ['title' => 'Design System & Glass Surfaces', 'desc' => 'Cohesive typography, contrast ratios, and responsive mobile-first component libraries.'],
                    ['title' => 'GSAP + Lenis Scroll Choreography', 'desc' => 'Smooth GPU-composited transitions that guide attention without slowing down the browser.'],
                    ['title' => 'Custom Three.js / WebGL Assets', 'desc' => 'Lightweight interactive 3D shaders and spatial visuals tailored to your brand story.'],
                    ['title' => 'Interactive Product Walkthroughs', 'desc' => 'Tabbed admin previews, scope estimators, and ROI calculators that convert visitors.'],
                ],
                'stack' => ['Tailwind v4', 'GSAP', 'Lenis', 'Three.js / GLSL', 'Vite'],
            ],
            'seo-performance' => [
                'title' => 'Technical SEO & Speed',
                'eyebrow' => 'SEARCH & CORE WEB VITALS',
                'meta_description' => 'Technical SEO audits, Core Web Vitals optimization, JSON-LD structured data, dynamic XML sitemaps, and server-side query caching.',
                'subtitle' => 'Turn slow websites into sub-second search-ready platforms with clean metadata, structured schema, and database query tuning.',
                'timeline' => '1–2 Weeks',
                'deliverables' => [
                    ['title' => 'Core Web Vitals Optimization', 'desc' => 'Eliminate render-blocking assets, compress payloads, and tune server response times.'],
                    ['title' => 'Structured Data (JSON-LD)', 'desc' => 'Organization, FAQPage, Service, and Article schema for rich Google search results.'],
                    ['title' => 'Dynamic Sitemaps & Canonicals', 'desc' => 'Automated /sitemap.xml generation, canonical tags, and clean robots.txt rules.'],
                    ['title' => 'Query & Cache Profiling', 'desc' => 'Indexed database lookups and response caching to sustain speed under traffic spikes.'],
                ],
                'stack' => ['Laravel SSR', 'JSON-LD Schema', 'MySQL Indexing', 'Cloudflare CDN', 'Vite'],
            ],
            'website-maintenance' => [
                'title' => 'Maintenance & Care Retainers',
                'eyebrow' => 'MANAGED RELIABILITY',
                'meta_description' => 'Ongoing Laravel & web maintenance, security patches, uptime monitoring, automated backups, and monthly feature iterations.',
                'subtitle' => 'Keep your production platform fast, patched, and evolving with dedicated engineering support and proactive monitoring.',
                'timeline' => 'Ongoing Monthly',
                'deliverables' => [
                    ['title' => 'Security Patches & Dependency Updates', 'desc' => 'Regular PHP, Laravel, and npm security updates verified before production deploy.'],
                    ['title' => 'Automated Backups & Rollbacks', 'desc' => 'Scheduled database and asset backups with fast recovery verification.'],
                    ['title' => 'Performance & Error Monitoring', 'desc' => 'Proactive log audits, route latency checks, and SSL/proxy health verification.'],
                    ['title' => 'Monthly Feature Iterations', 'desc' => 'Dedicated engineering hours for new landing pages, A/B tests, and UI refinements.'],
                ],
                'stack' => ['Git CI/CD', 'Laravel', 'MySQL Backups', 'Playwright E2E', 'Cloudflare'],
            ],
        ];
    }

    public static function industriesData(): array
    {
        return [
            'startups' => [
                'title' => 'SaaS & Startups',
                'eyebrow' => 'INDUSTRY VERTICAL',
                'meta_description' => 'Launch-ready SaaS marketing websites, interactive product demos, onboarding flows, and MVP web applications for startups.',
                'subtitle' => 'Move from pitch deck to a high-converting product site and scalable MVP built for investor demos and early customer acquisition.',
                'challenges' => [
                    'Explaining a technical product clearly within 5 seconds of landing.',
                    'Shipping an MVP quickly without accumulating unmaintainable spaghetti code.',
                    'Integrating billing, auth, and analytics cleanly from day one.',
                ],
                'solutions' => [
                    'Interactive hero visuals, live UI previews, and scope/ROI estimators.',
                    'Clean Laravel + Vite architecture with modular RBAC and API endpoints.',
                    'Sub-400ms page loads and technical SEO ready for organic growth.',
                ],
            ],
            'ecommerce' => [
                'title' => 'E-Commerce & Retail',
                'eyebrow' => 'INDUSTRY VERTICAL',
                'meta_description' => 'Fast D2C storefronts, one-page checkout funnels, payment gateway integrations, and custom inventory admin dashboards.',
                'subtitle' => 'Increase checkout completion rates with fast mobile-first storefronts and custom back-office inventory and order management.',
                'challenges' => [
                    'Slow storefront themes hurting mobile conversion and ad ROAS.',
                    'Multi-step checkout friction causing high cart abandonment.',
                    'Disconnected spreadsheets for SKU stock, orders, and customer history.',
                ],
                'solutions' => [
                    'Custom high-speed catalog & one-page glassmorphic checkout flows.',
                    'Unified Stripe, Razorpay, and COD telemetry in one operator dashboard.',
                    'Automated order status pipelines and customer lifecycle tracking.',
                ],
            ],
            'healthcare' => [
                'title' => 'Healthcare & Clinics',
                'eyebrow' => 'INDUSTRY VERTICAL',
                'meta_description' => 'Accessible clinic websites, doctor directories, online appointment booking workflows, and secure patient intake portals.',
                'subtitle' => 'Build patient trust with clear, accessible clinic platforms, fast mobile booking flows, and structured intake routing.',
                'challenges' => [
                    'Patients struggling to find specialists or book appointments on mobile.',
                    'Outdated, slow clinic websites failing local search visibility.',
                    'Manual phone-based enquiry handling slowing down front-desk teams.',
                ],
                'solutions' => [
                    'Clear service directories, doctor profiles, and mobile-first booking forms.',
                    'Local SEO schema, fast page speeds, and accessible high-contrast UI.',
                    'Role-gated enquiry & intake dashboard for clinic coordinators.',
                ],
            ],
            'finance' => [
                'title' => 'Finance & FinTech',
                'eyebrow' => 'INDUSTRY VERTICAL',
                'meta_description' => 'Executive FinTech websites, real-time analytics dashboards, interactive ROI calculators, and audit-ready role controls.',
                'subtitle' => 'Present complex financial products with precision—backed by hardened RBAC permissions, telemetry dashboards, and crisp UX.',
                'challenges' => [
                    'Communicating trust, security, and ROI to enterprise buyers.',
                    'Rendering data-heavy dashboards without sluggish browser performance.',
                    'Enforcing strict role-based access across internal teams.',
                ],
                'solutions' => [
                    'Interactive financial & ROI calculators tailored to buyer metrics.',
                    'Query-indexed Laravel backends with sub-400ms dashboard responses.',
                    'Granular role & permission matrices with encrypted HTTP-only sessions.',
                ],
            ],
            'real-estate' => [
                'title' => 'Real Estate & Property',
                'eyebrow' => 'INDUSTRY VERTICAL',
                'meta_description' => 'Interactive property showcase websites, filterable listing portals, and CRM-connected lead capture engines for real estate.',
                'subtitle' => 'Showcase properties with high-impact visuals, instant filtering, and automated lead routing straight to your sales team.',
                'challenges' => [
                    'Heavy image galleries slowing down mobile property browsing.',
                    'Unqualified leads without clear project scope or budget context.',
                    'No centralized view of property enquiries across developments.',
                ],
                'solutions' => [
                    'Lazy-loaded aspect-locked property cards and smooth modal previews.',
                    'Structured enquiry forms capturing project interest and timeline.',
                    'Lead Manager role access in `/admin` for fast sales follow-up.',
                ],
            ],
            'education' => [
                'title' => 'Education & Travel',
                'eyebrow' => 'INDUSTRY VERTICAL',
                'meta_description' => 'Course hubs, student portals, reservation engines, and automated booking workflows for education and travel brands.',
                'subtitle' => 'Deliver seamless booking, curriculum browsing, and student or traveler portals engineered for reliability.',
                'challenges' => [
                    'Confusing course or itinerary navigation on mobile devices.',
                    'Manual booking confirmations and fragmented enquiry records.',
                    'Poor search ranking for niche courses or travel packages.',
                ],
                'solutions' => [
                    'Structured catalog pages, clear FAQ accordions, and instant search.',
                    'Automated enquiry persistence, email alerts, and payment integrations.',
                    'Dedicated SEO landing pages and dynamic XML sitemap indexing.',
                ],
            ],
        ];
    }

    public static function serviceSlugs(): array
    {
        return array_keys(self::servicesData());
    }

    public static function industrySlugs(): array
    {
        return array_keys(self::industriesData());
    }

    public function service(string $slug)
    {
        $services = self::servicesData();
        abort_unless(isset($services[$slug]), 404);

        return view('service-show', [
            'slug' => $slug,
            'service' => $services[$slug],
            'allServices' => $services,
        ]);
    }

    public function industry(string $slug)
    {
        $industries = self::industriesData();
        abort_unless(isset($industries[$slug]), 404);

        return view('industry-show', [
            'slug' => $slug,
            'industry' => $industries[$slug],
            'allIndustries' => $industries,
        ]);
    }

    public function privacy()
    {
        return view('legal', [
            'title' => 'Privacy Policy',
            'metaDescription' => 'How Info IGA collects, uses, and protects enquiry and website session data.',
            'updated' => 'December 2026',
            'sections' => [
                [
                    'heading' => '1. Information We Collect',
                    'body' => 'When you submit a project enquiry or contact form on Info IGA, we collect the name, email address, phone number, and project brief you voluntarily provide so our engineering team can respond to your request.',
                ],
                [
                    'heading' => '2. How We Use Information',
                    'body' => 'Your contact details are used solely to scope projects, respond to enquiries, and deliver requested engineering services. We never sell, rent, or trade your personal information to third parties.',
                ],
                [
                    'heading' => '3. Cookies & Sessions',
                    'body' => 'We use essential, HTTP-only encrypted session cookies required for form security (CSRF protection) and authenticated admin sessions. No intrusive third-party ad trackers are loaded.',
                ],
                [
                    'heading' => '4. Data Security & Contact',
                    'body' => 'All traffic is encrypted over HTTPS/TLS, and administrative access is protected by role-based access control. To request data updates or deletion, email us via the address listed in our footer.',
                ],
            ],
        ]);
    }

    public function terms()
    {
        return view('legal', [
            'title' => 'Terms & Conditions',
            'metaDescription' => 'Terms of service, project scoping, intellectual property ownership, and engagement guidelines for Info IGA.',
            'updated' => 'December 2026',
            'sections' => [
                [
                    'heading' => '1. Scope & Estimates',
                    'body' => 'Interactive timelines and estimates shown on our website (including the Scope Estimator and ROI Calculator) are informational guides. Final project pricing, milestones, and deliverables are confirmed in a written proposal.',
                ],
                [
                    'heading' => '2. Intellectual Property & Code Ownership',
                    'body' => 'Upon full milestone completion and payment, clients receive 100% ownership of custom-developed project code, repositories, and assets created specifically for their engagement.',
                ],
                [
                    'heading' => '3. Acceptable Use',
                    'body' => 'You agree not to misuse forms, attempt unauthorized access to administrative endpoints, or submit automated spam requests against this platform.',
                ],
                [
                    'heading' => '4. Limitation of Liability',
                    'body' => 'Info IGA provides this website on an "as-is" basis and is not liable for indirect damages arising from third-party hosting, network outages, or external integrations.',
                ],
            ],
        ]);
    }
}
