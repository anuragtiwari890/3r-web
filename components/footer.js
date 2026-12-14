/**
 * Shared Site Footer & Careers Modal Component
 * Renders the unified footer and Careers modal across all 3R Automobile pages.
 */
(function () {
    const container = document.getElementById('site-footer');
    if (!container) return;

    const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const pageSlug = rawPath.split('/').pop().replace(/\.html$/i, '') || 'index';

    function footerLink(href, label, slug) {
        const isActive = slug === pageSlug;
        const linkClass = isActive
            ? 'text-primary font-bold transition flex items-center'
            : 'hover:text-primary transition flex items-center';
        return `<li><a href="${href}" class="${linkClass}"><i class="fa-solid fa-chevron-right text-[10px] mr-1.5 text-primary"></i>${label}</a></li>`;
    }

    const stickyActionConfigs = {
        'index': {
            ctaHref: '#quote-section',
            ctaLabel: 'Check Pickup & Get Quote',
            ctaIcon: 'fa-solid fa-calculator',
            waText: 'Hello, I am interested in scrapping my vehicle.'
        },
        'accidental-car-scrapping-towing': {
            ctaHref: '#accidental-form',
            ctaLabel: 'Send Photos for Quote',
            ctaIcon: 'fa-solid fa-camera',
            waText: 'Hello, I have an accidental car to scrap. Sharing photos.'
        },
        'bulk-vehicle-scrapping': {
            ctaHref: '#b2b-form',
            ctaLabel: 'Submit Bulk RFP',
            ctaIcon: 'fa-solid fa-briefcase',
            waText: 'Hello, I am enquiring about bulk fleet vehicle scrapping.'
        },
        'car-scrapping-boisar': {
            ctaHref: '#boisar-form',
            ctaLabel: 'Get Boisar Quote',
            ctaIcon: 'fa-solid fa-calculator',
            waText: 'Hello, I want to scrap my vehicle in Boisar.'
        },
        'car-scrapping-mumbai': {
            ctaHref: '#mumbai-form',
            ctaLabel: 'Get Mumbai Quote',
            ctaIcon: 'fa-solid fa-calculator',
            waText: 'Hello, I want to scrap my vehicle in Mumbai.'
        },
        'car-scrapping-navi-mumbai': {
            ctaHref: '#navi-mumbai-form',
            ctaLabel: 'Get Navi Mumbai Quote',
            ctaIcon: 'fa-solid fa-calculator',
            waText: 'Hello, I want to scrap my vehicle in Navi Mumbai.'
        },
        'car-scrapping-panvel': {
            ctaHref: '#panvel-form',
            ctaLabel: 'Get Panvel Quote',
            ctaIcon: 'fa-solid fa-calculator',
            waText: 'Hello, I want to scrap my vehicle in Panvel.'
        },
        'car-scrapping-dahisar-borivali': {
            ctaHref: '#dahisar-form',
            ctaLabel: 'Get Mumbai Quote',
            ctaIcon: 'fa-solid fa-calculator',
            waText: 'Hello, I want to scrap my car in Dahisar/Borivali.'
        },
        'car-scrapping-documents-certificate-of-deposit': {
            ctaHref: '#doc-enquiry',
            ctaLabel: 'Verify Documents',
            ctaIcon: 'fa-solid fa-clipboard-check',
            waText: 'Hello, I have questions about car scrapping documents and CoD.'
        },
        'car-scrapping-palghar': {
            ctaHref: '#quote-palghar',
            ctaLabel: 'Get Palghar Quote',
            ctaIcon: 'fa-solid fa-calculator',
            waText: 'Hello 3R Automobile, I want to scrap my vehicle in Palghar.'
        },
        'car-scrapping-thane': {
            ctaHref: '#thane-form',
            ctaLabel: 'Get Thane Quote',
            ctaIcon: 'fa-solid fa-calculator',
            waText: 'Hello, I want to scrap my car in Thane.'
        },
        'car-scrapping-vasai-virar': {
            ctaHref: '#vasai-form',
            ctaLabel: 'Get Vasai Quote',
            ctaIcon: 'fa-solid fa-calculator',
            waText: 'Hello, I want to scrap my car in Vasai-Virar.'
        },
        'why-us': {
            ctaHref: '#why-us-quote',
            ctaLabel: 'Get Trusted Quote',
            ctaIcon: 'fa-solid fa-shield-halved',
            waText: 'Hello 3R Automobile, I want a transparent scrap quote for my vehicle.'
        }
    };

    const actionConfig = stickyActionConfigs[pageSlug] || stickyActionConfigs['index'];
    const waHref = `https://wa.me/919820089081?text=${encodeURIComponent(actionConfig.waText)}`;

    if (!document.getElementById('sticky-footer-style')) {
        const styleEl = document.createElement('style');
        styleEl.id = 'sticky-footer-style';
        styleEl.textContent = `
            html, body {
                overflow-x: clip;
                max-width: 100%;
            }
            section {
                overflow-x: clip;
            }
            @media (max-width: 767px) {
                #sticky-footer-bar {
                    position: fixed !important;
                    left: 0 !important;
                    right: 0 !important;
                    bottom: 0 !important;
                    width: 100% !important;
                    z-index: 9999 !important;
                    display: block !important;
                    visibility: visible !important;
                    opacity: 1 !important;
                    background-color: #ffffff !important;
                    padding-bottom: env(safe-area-inset-bottom, 0px);
                }
            }
            @media (min-width: 768px) {
                #sticky-footer-bar {
                    display: none !important;
                }
            }
        `;
        document.head.appendChild(styleEl);
    }

    const footerHTML = `
    <!-- Footer -->
    <footer id="contact" class="bg-secondary text-gray-300 pt-16 pb-24 md:pb-8 border-t-[6px] border-primary">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                
                <!-- Company Info -->
                <div data-aos="fade-up" data-aos-delay="100">
                    <p class="mb-2 font-bold italic text-white text-base">"Recycle Today Drive Green Tomorrow"</p>
                    <p class="mb-5 text-xs text-gray-400 leading-relaxed">3R Automobile is Maharashtra's trusted scrap car buyer and MoRTH Government Authorized Registered Vehicle Scrapping Facility (RVSF) for cars, bikes, trucks, and fleets.</p>
                    <div class="flex space-x-3">
                        <a href="tel:+919820089081" aria-label="Call 3R Automobile" class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition duration-300 text-xs"><i class="fa-solid fa-phone"></i></a>
                        <a href="https://wa.me/919820089081?text=Hello%2C%20I%20want%20to%20sell%20my%20scrap%20vehicle." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp 3R Automobile" class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-[#25D366] hover:text-white transition duration-300 text-xs"><i class="fa-brands fa-whatsapp"></i></a>
                        <a href="mailto:info@3rautomobile.com" aria-label="Email 3R Automobile" class="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-gray-300 hover:bg-primary hover:text-white transition duration-300 text-xs"><i class="fa-solid fa-envelope"></i></a>
                    </div>
                </div>

                <!-- Dedicated Services -->
                <div data-aos="fade-up" data-aos-delay="200">
                    <h3 class="text-white font-bold text-sm mb-4 border-b border-gray-700 pb-2 inline-block">Dedicated Pages</h3>
                    <ul class="space-y-2.5 text-xs">
                        ${footerLink('/', 'Home — Scrap Car Buyer', 'index')}
                        ${footerLink('/why-us', 'Why Choose 3R (Trust & Process)', 'why-us')}
                        ${footerLink('/car-scrapping-palghar', 'Car Scrapping in Palghar', 'car-scrapping-palghar')}
                        ${footerLink('/car-scrapping-documents-certificate-of-deposit', 'Documents & CoD Checklist', 'car-scrapping-documents-certificate-of-deposit')}
                        ${footerLink('/accidental-car-scrapping-towing', 'Accidental Car & Towing', 'accidental-car-scrapping-towing')}
                        ${footerLink('/bulk-vehicle-scrapping', 'Bulk Fleet & Dealer Scrap', 'bulk-vehicle-scrapping')}
                        <li><button type="button" onclick="toggleModal('careersModal')" class="hover:text-primary transition flex items-center cursor-pointer text-left w-full"><i class="fa-solid fa-chevron-right text-[10px] mr-1.5 text-primary"></i>Careers at 3R</button></li>
                    </ul>
                </div>

                <!-- Regional Coverage Hubs -->
                <div data-aos="fade-up" data-aos-delay="250">
                    <h3 class="text-white font-bold text-sm mb-4 border-b border-gray-700 pb-2 inline-block">Regional Hubs</h3>
                    <ul class="space-y-2 text-xs">
                        ${footerLink('/car-scrapping-mumbai', 'Mumbai City & Suburbs', 'car-scrapping-mumbai')}
                        ${footerLink('/car-scrapping-navi-mumbai', 'Navi Mumbai & TTC MIDC', 'car-scrapping-navi-mumbai')}
                        ${footerLink('/car-scrapping-panvel', 'Panvel & Taloja MIDC', 'car-scrapping-panvel')}
                        ${footerLink('/car-scrapping-thane', 'Thane & Ghodbunder Road', 'car-scrapping-thane')}
                        ${footerLink('/car-scrapping-dahisar-borivali', 'Dahisar & Borivali (HQ)', 'car-scrapping-dahisar-borivali')}
                        ${footerLink('/car-scrapping-vasai-virar', 'Vasai–Virar Scrapping', 'car-scrapping-vasai-virar')}
                        ${footerLink('/car-scrapping-boisar', 'Car Scrapping in Boisar', 'car-scrapping-boisar')}
                    </ul>
                </div>

                <!-- Contact & Locations -->
                <div data-aos="fade-up" data-aos-delay="300">
                    <h3 class="text-white font-bold text-sm mb-4 border-b border-gray-700 pb-2 inline-block">Locations &amp; Contact</h3>
                    <div class="space-y-3 text-xs">
                        <div class="flex items-start gap-2.5 bg-white/5 border border-white/10 rounded-lg p-3">
                            <i class="fa-solid fa-location-dot mt-0.5 text-primary flex-shrink-0"></i>
                            <div>
                                <span class="block text-[11px] font-bold uppercase tracking-wider text-white mb-0.5">Head Office</span>
                                <span class="text-gray-300 leading-relaxed block">5, Sai Shakti Complex, H. S. Joshi Road, Opp. Jani Maidan, Dahisar – East, Mumbai - 400 068</span>
                            </div>
                        </div>
                        <div class="flex items-start gap-2.5 bg-white/5 border border-white/10 rounded-lg p-3">
                            <i class="fa-solid fa-industry mt-0.5 text-accent flex-shrink-0"></i>
                            <div>
                                <span class="block text-[11px] font-bold uppercase tracking-wider text-white mb-0.5">RVSF Scrapping Plant</span>
                                <span class="text-gray-300 leading-relaxed block">Survey No. 84, At - Kude, Opp. Boat Haloli Bridge, Taluka - Palghar, Dist - Palghar, Pin - 401404</span>
                            </div>
                        </div>
                        <div class="pt-1 space-y-2">
                            <div class="flex items-center gap-2">
                                <i class="fa-solid fa-phone text-primary w-3.5 text-center flex-shrink-0"></i>
                                <a href="tel:+919820089081" class="hover:text-white transition font-semibold">+91 98200 89081</a>
                            </div>
                            <div class="flex items-center gap-2">
                                <i class="fa-solid fa-envelope text-primary w-3.5 text-center flex-shrink-0"></i>
                                <a href="mailto:info@3rautomobile.com" class="hover:text-white transition">info@3rautomobile.com</a>
                            </div>
                        </div>
                    </div>
                    <!-- WhatsApp Click-to-Chat Button -->
                    <a href="https://wa.me/919820089081?text=Hello,%20I%20am%20interested%20in%20scrapping%20my%20vehicle." target="_blank" rel="noopener noreferrer" class="inline-flex items-center justify-center sm:justify-start w-full sm:w-auto mt-4 bg-[#25D366] hover:bg-[#128C7E] text-white px-4 py-2.5 sm:py-2 rounded-lg font-semibold text-xs transition shadow-md">
                        <i class="fa-brands fa-whatsapp text-base mr-1.5"></i> Chat on WhatsApp
                    </a>
                </div>
            </div>
            
            <div class="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
                <p>&copy; 2026 3R Automobile. All rights reserved.</p>
                <div class="mt-4 md:mt-0 flex gap-4">
                    <span class="flex items-center"><i class="fa-solid fa-shield-halved text-primary mr-1"></i> MoRTH Authorized</span>
                    <span class="flex items-center"><i class="fa-solid fa-certificate text-primary mr-1"></i> ISO Certified</span>
                </div>
            </div>
        </div>
    </footer>

    <!-- Careers Modal -->
    <div id="careersModal" class="fixed inset-0 z-[100] hidden">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" onclick="toggleModal('careersModal')"></div>
        
        <!-- Modal Content -->
        <div class="flex items-center justify-center min-h-screen px-4 pt-4 pb-20 text-center sm:p-0">
            <div class="relative bg-white rounded-xl text-left overflow-hidden shadow-2xl transform transition-all sm:my-8 sm:max-w-lg w-full">
                
                <!-- Header -->
                <div class="bg-gray-50 px-6 py-4 border-b border-gray-200 flex justify-between items-center">
                    <h3 class="text-xl leading-6 font-bold text-secondary">Join 3R Automobile</h3>
                    <button type="button" onclick="toggleModal('careersModal')" class="text-gray-400 hover:text-gray-500 transition cursor-pointer">
                        <i class="fa-solid fa-xmark text-2xl"></i>
                    </button>
                </div>
                
                <!-- Body / Form -->
                <div class="px-6 py-6">
                    <p class="text-sm text-gray-500 mb-6">We are always looking for passionate individuals to join our eco-friendly mission. Fill out the form below and upload your resume.</p>
                    
                    <form id="careersForm" class="space-y-4">
                        <input type="hidden" name="formType" value="career">
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                            <input type="text" name="name" required class="w-full border-gray-300 rounded-md border p-2 focus:ring-primary focus:border-primary transition" placeholder="Enter Full Name">
                        </div>
                        <div class="grid grid-cols-2 gap-4">
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                                <input type="email" name="email" required class="w-full border-gray-300 rounded-md border p-2 focus:ring-primary focus:border-primary transition" placeholder="you@example.com">
                            </div>
                            <div>
                                <label class="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                                <input type="tel" name="phone" required class="w-full border-gray-300 rounded-md border p-2 focus:ring-primary focus:border-primary transition" placeholder="+91 XXXXX XXXXX">
                            </div>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Position Applied For</label>
                            <select name="position" class="w-full border-gray-300 rounded-md border p-2 focus:ring-primary focus:border-primary bg-white transition">
                                <option>Facility Manager</option>
                                <option>Dismantling Technician</option>
                                <option>Customer Support Executive</option>
                                <option>Logistics / Towing Coordinator</option>
                                <option>Other</option>
                            </select>
                        </div>
                        <div>
                            <label class="block text-sm font-medium text-gray-700 mb-1">Upload Resume (PDF, DOCX)</label>
                            <input type="file" name="resume" accept=".pdf,.doc,.docx" required class="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-primary hover:file:bg-green-100 transition cursor-pointer border border-gray-300 rounded-md p-1">
                        </div>
                        <div id="careerMessage" class="hidden text-sm font-bold p-3 rounded-md text-center"></div>

                        <button type="submit" id="careerBtn" class="w-full bg-primary hover:bg-green-700 text-white font-bold py-3 rounded-md transition mt-6 shadow-md transform hover:scale-[1.02]">
                            Submit Application
                        </button>
                    </form>
                </div>
            </div>
        </div>
    </div>

    <!-- Mobile-Only Always-Visible Sticky Bottom Action Bar -->
    <div id="sticky-footer-bar" style="position:fixed;bottom:0;left:0;right:0;width:100%;z-index:9999;background-color:#ffffff;" class="md:hidden fixed bottom-0 left-0 right-0 z-[9999] bg-white border-t border-gray-200 shadow-[0_-4px_20px_rgba(0,0,0,0.12)]">
        <div class="px-3 py-2.5 flex items-center gap-2.5">
            <a href="tel:+919820089081" aria-label="Call Now" class="w-11 h-11 flex-shrink-0 flex items-center justify-center bg-secondary text-white rounded-xl active:scale-95 transition shadow-sm">
                <i class="fa-solid fa-phone text-accent text-base"></i>
            </a>
            <a href="${waHref}" target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" class="w-11 h-11 flex-shrink-0 flex items-center justify-center bg-[#25D366] text-white rounded-xl active:scale-95 transition shadow-sm">
                <i class="fa-brands fa-whatsapp text-xl"></i>
            </a>
            <a href="${actionConfig.ctaHref}" class="flex-1 h-11 flex items-center justify-center gap-1.5 bg-primary hover:bg-green-700 text-white font-bold text-xs sm:text-sm rounded-xl shadow-md active:scale-95 transition">
                <i class="${actionConfig.ctaIcon} text-accent"></i> ${actionConfig.ctaLabel}
            </a>
        </div>
    </div>`;

    container.outerHTML = footerHTML;

    const stickyBar = document.getElementById('sticky-footer-bar');
    if (stickyBar && stickyBar.parentElement !== document.body) {
        document.body.appendChild(stickyBar);
    }

    if (typeof window.toggleModal !== 'function') {
        window.toggleModal = function (modalID) {
            const modal = document.getElementById(modalID);
            if (!modal) return;
            if (modal.classList.contains('hidden')) {
                modal.classList.remove('hidden');
                document.body.style.overflow = 'hidden';
            } else {
                modal.classList.add('hidden');
                document.body.style.overflow = 'auto';
            }
        };
    }

    const careersForm = document.getElementById('careersForm');
    if (careersForm) {
        careersForm.addEventListener('submit', async function (event) {
            event.preventDefault();
            const btn = document.getElementById('careerBtn');
            const msg = document.getElementById('careerMessage');
            const formData = new FormData(careersForm);

            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin mr-2"></i> Sending...';
            msg.classList.add('hidden');
            msg.classList.remove('bg-red-100', 'text-red-700', 'bg-green-100', 'text-green-700');

            try {
                const response = await fetch('/api/submit', {
                    method: 'POST',
                    body: formData
                });

                if (response.ok) {
                    careersForm.reset();
                    msg.textContent = 'Application submitted! We will review your resume.';
                    msg.classList.add('bg-green-100', 'text-green-700');
                    msg.classList.remove('hidden');
                } else {
                    throw new Error('Server error');
                }
            } catch (error) {
                msg.textContent = 'Oops! Something went wrong. Please try again or contact us directly.';
                msg.classList.add('bg-red-100', 'text-red-700');
                msg.classList.remove('hidden');
            } finally {
                btn.disabled = false;
                btn.innerHTML = 'Submit Application';
            }
        });
    }
})();
