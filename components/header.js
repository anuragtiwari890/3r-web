/**
 * Shared Site Header Component
 * Renders the unified navigation bar across all 3R Automobile pages.
 */
(function () {
    const container = document.getElementById('site-header');
    if (!container) return;

    const rawPath = window.location.pathname.replace(/\/+$/, '') || '/';
    const pageSlug = rawPath.split('/').pop().replace(/\.html$/i, '') || 'index';
    const isHome = pageSlug === 'index' || rawPath === '/';

    const homeHref = isHome ? '#home' : '/';
    const faqHref = isHome ? '#faq' : '/#faq';

    const quoteTargets = {
        'index': '#quote-section',
        'accidental-car-scrapping-towing': '#accidental-form',
        'bulk-vehicle-scrapping': '#b2b-form',
        'car-scrapping-boisar': '#boisar-form',
        'car-scrapping-dahisar-borivali': '#dahisar-form',
        'car-scrapping-documents-certificate-of-deposit': '#doc-enquiry',
        'car-scrapping-mumbai': '#mumbai-form',
        'car-scrapping-navi-mumbai': '#navi-mumbai-form',
        'car-scrapping-palghar': '#quote-palghar',
        'car-scrapping-panvel': '#panvel-form',
        'car-scrapping-thane': '#thane-form',
        'car-scrapping-vasai-virar': '#vasai-form',
        'why-us': '#why-us-quote'
    };
    const quoteHref = quoteTargets[pageSlug] || '/#quote-section';

    const serviceAreas = [
        { label: 'Palghar (Kude RVSF Plant)', href: '/car-scrapping-palghar', slug: 'car-scrapping-palghar', badge: 'Plant' },
        { label: 'Mumbai City & Suburbs', href: '/car-scrapping-mumbai', slug: 'car-scrapping-mumbai', badge: '' },
        { label: 'Navi Mumbai & TTC MIDC', href: '/car-scrapping-navi-mumbai', slug: 'car-scrapping-navi-mumbai', badge: '' },
        { label: 'Panvel & Taloja MIDC', href: '/car-scrapping-panvel', slug: 'car-scrapping-panvel', badge: '' },
        { label: 'Thane & Ghodbunder Road', href: '/car-scrapping-thane', slug: 'car-scrapping-thane', badge: '' },
        { label: 'Dahisar & Borivali', href: '/car-scrapping-dahisar-borivali', slug: 'car-scrapping-dahisar-borivali', badge: 'HQ' },
        { label: 'Vasai–Virar & Nalasopara', href: '/car-scrapping-vasai-virar', slug: 'car-scrapping-vasai-virar', badge: '' },
        { label: 'Boisar & Tarapur MIDC', href: '/car-scrapping-boisar', slug: 'car-scrapping-boisar', badge: '' }
    ];

    const isServiceAreaActive = serviceAreas.some((area) => area.slug === pageSlug);

    const navItems = [
        { label: 'Why Us', href: '/why-us', slug: 'why-us', icon: '' },
        { label: 'Documents & CoD', href: '/car-scrapping-documents-certificate-of-deposit', slug: 'car-scrapping-documents-certificate-of-deposit', icon: '' },
        { label: 'Accidental Towing', href: '/accidental-car-scrapping-towing', slug: 'accidental-car-scrapping-towing', icon: '' },
        { label: 'Bulk Fleets', href: '/bulk-vehicle-scrapping', slug: 'bulk-vehicle-scrapping', icon: '' },
        { label: 'FAQ', href: faqHref, slug: '__faq__', icon: '' }
    ];

    function navLinkHtml(item, isMobile) {
        const isActive = item.slug === pageSlug;
        const iconHtml = item.icon ? `<i class="${item.icon}"></i>` : '';
        if (isMobile) {
            const cls = isActive ? 'text-primary font-bold bg-green-50' : 'text-gray-700 hover:text-primary hover:bg-gray-50';
            return `<a href="${item.href}" class="block px-3 py-2.5 rounded-lg text-sm font-medium transition ${cls}">${iconHtml}${item.label}</a>`;
        }
        const cls = isActive ? 'font-semibold text-primary' : 'hover:text-primary transition';
        return `<a href="${item.href}" class="${cls}">${iconHtml}${item.label}</a>`;
    }

    const homeDesktopLink = navLinkHtml({ label: 'Home', href: homeHref, slug: 'index', icon: '' }, false);
    const homeMobileLink = navLinkHtml({ label: 'Home', href: homeHref, slug: 'index', icon: '' }, true);
    const desktopLinks = navItems.map((item) => navLinkHtml(item, false)).join('\n                ');
    const mobileLinks = navItems.map((item) => navLinkHtml(item, true)).join('\n            ');

    const desktopAreaLinks = serviceAreas.map((area) => {
        const isActive = area.slug === pageSlug;
        const activeCls = isActive ? 'bg-green-50 text-primary font-bold' : 'text-gray-700 hover:bg-gray-50 hover:text-primary';
        const badgeHtml = area.badge ? `<span class="text-[10px] uppercase font-bold px-2 py-0.5 rounded-full bg-green-100 text-primary">${area.badge}</span>` : '';
        return `<a href="${area.href}" class="flex items-center justify-between px-4 py-2.5 text-sm transition ${activeCls}">
                            <span class="flex items-center gap-2"><i class="fa-solid fa-location-dot text-primary text-xs"></i>${area.label}</span>
                            ${badgeHtml}
                        </a>`;
    }).join('\n                        ');

    const mobileAreaLinks = serviceAreas.map((area) => {
        const isActive = area.slug === pageSlug;
        const activeCls = isActive ? 'text-primary font-bold bg-green-50' : 'text-gray-600 hover:text-primary hover:bg-gray-50';
        const badgeHtml = area.badge ? `<span class="text-[10px] uppercase font-bold px-1.5 py-0.5 rounded bg-green-100 text-primary">${area.badge}</span>` : '';
        return `<a href="${area.href}" class="flex items-center justify-between px-3 py-2 rounded-lg text-sm transition ${activeCls}">
                        <span class="flex items-center gap-2"><i class="fa-solid fa-location-dot text-primary text-xs"></i>${area.label}</span>
                        ${badgeHtml}
                    </a>`;
    }).join('\n                ');

    const serviceAreasBtnClass = isServiceAreaActive
        ? 'font-semibold text-primary'
        : 'hover:text-primary transition';

    const headerHTML = `
    <header class="bg-white shadow-md sticky top-0 z-50">
        <!-- Desktop Top Brand & Authority Bar -->
        <div class="hidden lg:block border-b border-gray-100 bg-white">
            <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 grid grid-cols-3 items-center gap-4">
                <!-- Left: Emblem of India + Ministry of Road Transport & Highways -->
                <div class="flex items-center gap-3 justify-start">
                    <img src="/assets/images/emblem-of-India.svg" alt="Emblem of India" width="48" height="48" class="h-12 w-auto flex-shrink-0 object-contain">
                    <div class="leading-tight">
                        <span class="block text-[11px] font-extrabold tracking-wide text-secondary uppercase">Ministry of Road Transport &amp; Highways</span>
                        <span class="block text-[11px] font-semibold text-gray-700 mt-0.5">Government of India</span>
                        <span class="block text-[10px] text-gray-500">(Regulatory Framework for Vehicle Scrapping)</span>
                    </div>
                </div>

                <!-- Center: 3R Automobile Brand Logo -->
                <div class="flex items-center justify-center">
                    <a href="${homeHref}" class="flex items-center gap-3">
                        <img src="/assets/images/3r-new-logo.png" alt="3R Automobile Scrap Car Buyer &amp; RVSF Logo" width="48" height="48" class="h-12 w-auto object-contain">
                        <div class="text-left leading-tight">
                            <span class="block text-xl font-extrabold text-secondary tracking-tight">3R AUTOMOBILE</span>
                            <span class="block text-[10px] font-bold text-gray-600 tracking-wider uppercase">Registered Vehicle Scrapping Facility (RVSF)</span>
                            <span class="block text-[10px] font-extrabold text-primary tracking-wider uppercase mt-0.5">Recycle Today &bull; Drive Green Tomorrow</span>
                        </div>
                    </a>
                </div>

                <!-- Right: Direct Phone & WhatsApp Contact -->
                <div class="flex items-center justify-end gap-5">
                    <a href="tel:+919820089081" class="flex items-center gap-2.5 group">
                        <span class="w-9 h-9 rounded-full border border-gray-200 bg-gray-50 flex items-center justify-center text-secondary group-hover:border-primary group-hover:text-primary transition">
                            <i class="fa-solid fa-phone text-sm"></i>
                        </span>
                        <span class="text-left leading-tight">
                            <span class="block text-[10px] font-semibold uppercase tracking-wider text-gray-500">Call Directly</span>
                            <span class="block text-sm font-extrabold text-secondary group-hover:text-primary transition">+91 98200 89081</span>
                        </span>
                    </a>
                    <span class="h-8 w-px bg-gray-200"></span>
                    <a href="https://wa.me/919820089081?text=Hello%2C%20I%20want%20to%20sell%20my%20scrap%20car%20and%20get%20a%20quote." target="_blank" rel="noopener noreferrer" class="flex items-center gap-2.5 group">
                        <span class="w-9 h-9 rounded-full border border-green-200 bg-green-50 flex items-center justify-center text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition">
                            <i class="fa-brands fa-whatsapp text-base"></i>
                        </span>
                        <span class="text-left leading-tight">
                            <span class="block text-[10px] font-semibold uppercase tracking-wider text-gray-500">WhatsApp</span>
                            <span class="block text-sm font-extrabold text-primary group-hover:text-green-700 transition">Chat with Us</span>
                        </span>
                    </a>
                </div>
            </div>
        </div>

        <!-- Mobile Top Authority Strip (Minimal, Single-Line) -->
        <div class="lg:hidden bg-slate-50 border-b border-gray-100 px-3 py-1 text-center">
            <p class="text-[9.5px] sm:text-[11px] font-bold tracking-wide text-secondary uppercase truncate">
                <i class="fa-solid fa-shield-halved text-primary mr-1"></i>Ministry of Road Transport &amp; Highways &bull; Authorized RVSF
            </p>
        </div>

        <!-- Navigation Menu Bar (Desktop Menu + Mobile Compact Bar) -->
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-14 lg:h-12 gap-2">
            <!-- Mobile Brand Logo + Tagline (Compact & Uncrowded) -->
            <div class="flex-shrink min-w-0 flex items-center lg:hidden">
                <a href="${homeHref}" class="flex items-center gap-2.5 min-w-0">
                    <img src="/assets/images/3r-new-logo.png" alt="3R Automobile Scrap Car Buyer Logo" width="40" height="40" class="h-10 w-auto flex-shrink-0 object-contain">
                    <div class="leading-tight min-w-0">
                        <span class="block text-sm sm:text-base font-extrabold text-secondary tracking-tight truncate">3R AUTOMOBILE</span>
                        <span class="block text-[9px] sm:text-[10px] font-bold text-primary tracking-wider uppercase truncate">Recycle Today &bull; Drive Green Tomorrow</span>
                    </div>
                </a>
            </div>

            <!-- Desktop Menu Links (Phone number removed from menu row) -->
            <nav class="hidden lg:flex space-x-5 xl:space-x-6 font-medium text-gray-700 items-center text-sm whitespace-nowrap">
                ${homeDesktopLink}
                <!-- Service Areas Dropdown -->
                <div class="relative" id="serviceAreasDropdown">
                    <button type="button" id="serviceAreasBtn" aria-haspopup="true" aria-expanded="false" class="inline-flex items-center gap-1.5 py-2 cursor-pointer ${serviceAreasBtnClass}">
                        <i class="fa-solid fa-location-dot text-primary"></i>
                        <span>Service Areas</span>
                        <i class="fa-solid fa-chevron-down text-[10px] transition-transform duration-200" id="serviceAreasChevron"></i>
                    </button>
                    <div id="serviceAreasMenu" class="hidden absolute left-0 top-full pt-2 w-72 z-50">
                        <div class="bg-white rounded-xl shadow-2xl border border-gray-100 py-2 overflow-hidden">
                            <div class="px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-400 border-b border-gray-100 mb-1">
                                Maharashtra &amp; MMR Coverage
                            </div>
                            ${desktopAreaLinks}
                        </div>
                    </div>
                </div>
                ${desktopLinks}
                <button type="button" onclick="toggleModal('careersModal')" class="hover:text-primary transition font-medium cursor-pointer">Careers</button>
            </nav>

            <!-- Desktop Right CTA / Mobile Menu Toggle -->
            <div class="flex items-center gap-3">
                <a href="${quoteHref}" class="hidden lg:inline-flex items-center gap-1.5 bg-accent hover:bg-amber-500 text-secondary font-extrabold text-xs px-5 py-2 rounded-full shadow-sm transition transform hover:-translate-y-0.5">
                    <span>Get Scrap Quote</span>
                    <i class="fa-solid fa-arrow-right text-[11px]"></i>
                </a>
                <button type="button" id="mobileMenuToggle" aria-label="Toggle navigation menu" aria-expanded="false" class="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-secondary hover:bg-gray-100 focus:outline-none transition">
                    <i class="fa-solid fa-bars text-xl" id="mobileMenuIcon"></i>
                </button>
            </div>
        </div>

        <!-- Mobile Navigation Drawer -->
        <div id="mobileNavMenu" class="hidden lg:hidden bg-white border-t border-gray-100 px-4 pt-2 pb-4 space-y-1 shadow-lg max-h-[80vh] overflow-y-auto">
            ${homeMobileLink}
            <div>
                <button type="button" id="mobileServiceAreasBtn" aria-expanded="false" class="flex items-center justify-between w-full px-3 py-2.5 rounded-lg text-sm font-medium transition cursor-pointer ${isServiceAreaActive ? 'text-primary font-bold bg-green-50' : 'text-gray-700 hover:text-primary hover:bg-gray-50'}">
                    <span class="flex items-center gap-2"><i class="fa-solid fa-location-dot text-primary"></i>Service Areas</span>
                    <i class="fa-solid fa-chevron-down text-xs transition-transform duration-200" id="mobileServiceAreasChevron"></i>
                </button>
                <div id="mobileServiceAreasList" class="hidden pl-3 mt-1 space-y-0.5 border-l-2 border-green-100 ml-3">
                    ${mobileAreaLinks}
                </div>
            </div>
            ${mobileLinks}
            <button type="button" data-close-menu="true" onclick="toggleModal('careersModal')" class="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 hover:text-primary hover:bg-gray-50 transition cursor-pointer">Careers</button>
            <div class="pt-2 mt-2 border-t border-gray-100">
                <a href="tel:+919820089081" class="flex items-center justify-center gap-2 bg-primary hover:bg-green-700 text-white font-bold text-sm py-2.5 px-4 rounded-lg transition">
                    <i class="fa-solid fa-phone"></i> Call +91 98200 89081
                </a>
            </div>
        </div>
    </header>`;

    container.outerHTML = headerHTML;

    // Desktop Service Areas dropdown (hover + click + outside/Escape close)
    const dropdown = document.getElementById('serviceAreasDropdown');
    const dropdownBtn = document.getElementById('serviceAreasBtn');
    const dropdownMenu = document.getElementById('serviceAreasMenu');
    const dropdownChevron = document.getElementById('serviceAreasChevron');

    function setDropdownOpen(open) {
        if (!dropdownBtn || !dropdownMenu) return;
        dropdownMenu.classList.toggle('hidden', !open);
        dropdownBtn.setAttribute('aria-expanded', String(open));
        if (dropdownChevron) {
            dropdownChevron.classList.toggle('rotate-180', open);
        }
    }

    if (dropdown && dropdownBtn && dropdownMenu) {
        dropdown.addEventListener('mouseenter', function () { setDropdownOpen(true); });
        dropdown.addEventListener('mouseleave', function () { setDropdownOpen(false); });
        dropdownBtn.addEventListener('click', function (e) {
            e.stopPropagation();
            setDropdownOpen(dropdownMenu.classList.contains('hidden'));
        });
        document.addEventListener('click', function (e) {
            if (!dropdown.contains(e.target)) setDropdownOpen(false);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape') setDropdownOpen(false);
        });
    }

    // Mobile menu & Service Areas accordion
    const toggleBtn = document.getElementById('mobileMenuToggle');
    const mobileMenu = document.getElementById('mobileNavMenu');
    const menuIcon = document.getElementById('mobileMenuIcon');
    const mobileAreasBtn = document.getElementById('mobileServiceAreasBtn');
    const mobileAreasList = document.getElementById('mobileServiceAreasList');
    const mobileAreasChevron = document.getElementById('mobileServiceAreasChevron');

    if (mobileAreasBtn && mobileAreasList) {
        mobileAreasBtn.addEventListener('click', function () {
            const isHidden = mobileAreasList.classList.toggle('hidden');
            mobileAreasBtn.setAttribute('aria-expanded', String(!isHidden));
            if (mobileAreasChevron) {
                mobileAreasChevron.classList.toggle('rotate-180', !isHidden);
            }
        });
    }

    if (toggleBtn && mobileMenu && menuIcon) {
        toggleBtn.addEventListener('click', function () {
            const isHidden = mobileMenu.classList.toggle('hidden');
            toggleBtn.setAttribute('aria-expanded', String(!isHidden));
            menuIcon.className = isHidden ? 'fa-solid fa-bars text-xl' : 'fa-solid fa-xmark text-xl';
        });

        mobileMenu.querySelectorAll('a, button[data-close-menu]').forEach(function (el) {
            el.addEventListener('click', function () {
                mobileMenu.classList.add('hidden');
                toggleBtn.setAttribute('aria-expanded', 'false');
                menuIcon.className = 'fa-solid fa-bars text-xl';
            });
        });
    }
})();
