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
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
            <!-- Brand Logo -->
            <div class="flex-shrink-0 flex items-center">
                <a href="${homeHref}" class="flex items-center">
                    <img src="assets/images/3r-new-logo.png" alt="3R Automobile Logo" class="h-12 md:h-14 w-auto object-contain">
                </a>
            </div>
            <!-- Desktop Menu -->
            <nav class="hidden lg:flex space-x-6 font-medium text-gray-600 items-center text-sm">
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
            <!-- CTA / Contact & Mobile Toggle -->
            <div class="flex items-center gap-3">
                <a href="tel:+919820089081" class="hidden md:inline-flex items-center text-secondary font-bold text-sm lg:text-base hover:text-primary transition">
                    <i class="fa-solid fa-phone text-primary mr-1.5"></i>+91 98200 89081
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
