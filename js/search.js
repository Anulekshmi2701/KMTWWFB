(function () {
    function initKmtGlobalSearch() {
        const existing = document.getElementById("searchModal");
        if (existing) existing.remove();

        // 1. Inject Top-Aligned Maroon Search Modal
        const modalHTML = `
        <div class="modal fade notranslate" id="searchModal" tabindex="-1" aria-labelledby="kmtSearchModalLabel" aria-hidden="true">
            <div class="modal-dialog modal-lg mt-4 mx-auto" style="max-width: 760px;">
                <div class="modal-content border-0 rounded-4 overflow-hidden shadow-lg">
                    <div class="modal-header border-0 px-4 py-3" style="background: linear-gradient(135deg, #5A0E24 0%, #3d0817 100%);">
                        <h5 class="modal-title text-white fw-bold d-flex align-items-center gap-2" id="kmtSearchModalLabel" style="font-size: 16px;">
                            <i class="fas fa-search" style="color: #E4B028;"></i> Search KMTWWFB Portal
                        </h5>
                        <button type="button" class="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <div class="modal-body p-4" style="background-color: #FAF3E1;">
                        <div class="input-group input-group-lg shadow-sm rounded-pill overflow-hidden border bg-white" style="border-color: #5A0E24 !important;">
                            <span class="input-group-text bg-white border-0 ps-4">
                                <i class="fas fa-search" style="color: #5A0E24;"></i>
                            </span>
                            <input type="text" id="kmtGlobalSearchInput" class="form-control border-0 shadow-none" 
                                placeholder="Type to search schemes, payment, registration, status..." autocomplete="off" style="font-size: 15px;">
                            <button type="button" id="kmtClearSearchBtn" class="btn bg-white border-0 text-muted pe-3" style="display: none;" title="Clear">
                                <i class="fas fa-times"></i>
                            </button>
                        </div>

                        <!-- Search Results List (Hidden until user types) -->
                        <div id="kmtSearchResultsList" class="mt-3" style="max-height: 360px; overflow-y: auto; display: none;"></div>
                    </div>
                </div>
            </div>
        </div>`;

        document.body.insertAdjacentHTML("beforeend", modalHTML);

        // 2. Styling for Search Results (Maroon & Gold Accents)
        const oldStyle = document.getElementById("kmtSearchStyle");
        if (oldStyle) oldStyle.remove();

        const style = document.createElement("style");
        style.id = "kmtSearchStyle";
        style.innerHTML = `
            #searchModal .modal-dialog {
                margin-top: 1.5rem !important;
            }
            .kmt-search-result-item {
                display: flex;
                align-items: center;
                justify-content: space-between;
                background: #ffffff;
                border: 1px solid #e6d5b8;
                border-left: 4px solid #5A0E24;
                border-radius: 12px;
                padding: 12px 16px;
                margin-bottom: 10px;
                text-decoration: none;
                transition: all 0.2s ease;
            }
            .kmt-search-result-item:hover {
                transform: translateX(5px);
                border-left-color: #E4B028;
                background-color: #fffdf9;
                box-shadow: 0 4px 12px rgba(90, 14, 36, 0.14);
            }
            .kmt-search-icon-circle {
                width: 38px;
                height: 38px;
                background-color: #f9ecef;
                color: #5A0E24;
            }
            .kmt-search-open-badge {
                background-color: #5A0E24;
                color: #ffd66b;
                border: 1px solid #E4B028;
                font-size: 11.5px;
            }
        `;
        document.head.appendChild(style);

        // 3. Complete Search Index
        const siteIndex = [
            { title: "Home - KMTWWFB Portal", desc: "Main dashboard, online services, leadership & board overview", url: "index.html", icon: "fas fa-home", keywords: "home index main kmtwwfb ഹോം" },
            { title: "About KMTWWFB", desc: "History, mission, 1985 Act & board structure", url: "about.html", icon: "fas fa-info-circle", keywords: "about board history act 1985 ഞങ്ങളെക്കുറിച്ച്" },
            { title: "Online Contribution Payment", desc: "Pay monthly welfare fund contribution via UPI, Card, NetBanking", url: "Payment.html", icon: "fas fa-credit-card", keywords: "payment pay upi contribution receipt fee അംശാദായം പണമടയ്ക്കൽ രസീത്" },
            { title: "Employee Registration (Form 1)", desc: "Enroll motor transport workers for welfare fund membership", url: "employee.html", icon: "fas fa-user-plus", keywords: "employee worker registration form 1 join driver conductor തൊഴിലാളി രജിസ്ട്രേഷൻ" },
            { title: "Vehicle Registration (Form 2 & 3)", desc: "Register motor transport vehicles online with KMTWWFB", url: "vehicle.html", icon: "fas fa-bus", keywords: "vehicle bus auto taxi rc registration form 2 form 3 വാഹനം രജിസ്ട്രേഷൻ" },
            { title: "Application Status Tracking", desc: "Check pending or approved application status using Application ID", url: "status.html", icon: "fas fa-search-location", keywords: "status track application approval pending അപേക്ഷ സ്റ്റാറ്റസ്" },
            { title: "Gallery", desc: "Photos & events of Kerala Motor Transport Workers Welfare Fund Board", url: "gallery.html", icon: "fas fa-images", keywords: "gallery photos events images ഗാലറി ഫോട്ടോ" },
            { title: "Contact Us & District Offices", desc: "Head office Kollam address, phone numbers (0474-2742818) & feedback", url: "contact.html", icon: "fas fa-phone-alt", keywords: "contact phone address kollam office helpline ബന്ധപ്പെടുക ഫോൺ വിലാസം" },
            { title: "All Welfare Benefits Overview", desc: "View all 11 welfare & special schemes for motor workers", url: "welfare.html", icon: "fas fa-hand-holding-heart", keywords: "welfare benefits schemes list ക്ഷേമ പദ്ധതികൾ" },
            { title: "Educational Scholarship Scheme (Open)", desc: "Financial scholarship for students of registered motor employees", url: "welfare.html?scheme=scholarship", icon: "fas fa-graduation-cap", keywords: "education scholarship student mark list plus one degree വിദ്യാഭ്യാസ സ്കോളർഷിപ്പ്" },
            { title: "Ruby Jubilee Labour Excellence Award (Special)", desc: "14 Free Autorickshaw awards & 26 cash awards of ₹25,000 each", url: "welfare.html?scheme=ruby_jubilee", icon: "fas fa-crown", keywords: "ruby jubilee award autorickshaw 25000 excellence questionnaire റൂബി ജൂബിലി അവാർഡ്" },
            { title: "All Kerala Women Empowerment – Autorickshaw Scheme (Special)", desc: "Financial assistance & 90% bank loan for 500 women beneficiaries", url: "welfare.html?scheme=women_autorickshaw", icon: "fas fa-taxi", keywords: "women empowerment autorickshaw loan scheme female 500 വനിത ഓട്ടോറിക്ഷ വായ്പ" },
            { title: "Special Reward Scheme", desc: "Awards for children excelling in academics, arts & athletics", url: "welfare.html?scheme=special_reward", icon: "fas fa-award", keywords: "special reward arts sports athletics child സ്പെഷ്യൽ റിവാർഡ്" },
            { title: "Study Kit Benefit", desc: "Essential school study materials for children of registered employees", url: "welfare.html?scheme=study_kit", icon: "fas fa-book-open", keywords: "study kit school books uniform സ്റ്റഡി കിറ്റ്" },
            { title: "Maternity Benefit", desc: "Financial support for women motor transport employees during maternity", url: "welfare.html?scheme=maternity", icon: "fas fa-baby-carriage", keywords: "maternity pregnancy delivery birth certificate പ്രസവാനുകൂല്യം" },
            { title: "Marriage Benefit", desc: "Marriage financial assistance for employees or their daughters", url: "welfare.html?scheme=marriage", icon: "fas fa-ring", keywords: "marriage wedding daughter financial aid വിവാഹ ധനസഹായം" },
            { title: "Medical Treatment Benefit", desc: "Financial aid for major medical treatments and hospitalization", url: "welfare.html?scheme=medical", icon: "fas fa-heartbeat", keywords: "medical hospital treatment disease disability ചികിത്സാ സഹായം" },
            { title: "Death Benefit", desc: "Social security financial aid for bereaved families & nominees", url: "welfare.html?scheme=death", icon: "fas fa-hands-helping", keywords: "death benefit nominee family claim മരണാനന്തര സഹായം" },
            { title: "Accidental Death Benefit", desc: "Enhanced financial assistance for families in case of accidental death", url: "welfare.html?scheme=accidental_death", icon: "fas fa-shield-alt", keywords: "accidental death fir postmortem അപകട മരണ സഹായം" },
            { title: "Funeral Benefit", desc: "Immediate financial support for funeral & last-rite expenses", url: "welfare.html?scheme=funeral", icon: "fas fa-praying-hands", keywords: "funeral last rites expenses സംസ്കാര ചടങ്ങ്" },
            { title: "Admin / Official Login", desc: "Authorized login portal for KMTWWFB officials", url: "login.html", icon: "fas fa-user-lock", keywords: "admin login official staff അഡ്മിൻ ലോഗിൻ" }
        ];

        const searchInput = document.getElementById("kmtGlobalSearchInput");
        const clearBtn = document.getElementById("kmtClearSearchBtn");
        const resultsList = document.getElementById("kmtSearchResultsList");
        const searchModalEl = document.getElementById("searchModal");

        function renderSearchResults(query) {
            const q = query.trim().toLowerCase();

            if (!q) {
                clearBtn.style.display = "none";
                resultsList.style.display = "none";
                resultsList.innerHTML = "";
                return;
            }

            clearBtn.style.display = "inline-block";
            resultsList.style.display = "block";

            const matches = siteIndex.filter(item =>
                item.title.toLowerCase().includes(q) ||
                item.desc.toLowerCase().includes(q) ||
                item.keywords.toLowerCase().includes(q)
            );

            if (matches.length === 0) {
                resultsList.innerHTML = `
                    <div class="text-center py-3">
                        <i class="fas fa-search-minus fa-lg mb-2" style="color: #5A0E24;"></i>
                        <p class="fw-bold text-dark mb-0 small">No matching results found for "${query}"</p>
                    </div>
                `;
                return;
            }

            resultsList.innerHTML = matches.map(item => `
                <a href="${item.url}" class="kmt-search-result-item">
                    <div class="d-flex align-items-center gap-3">
                        <div class="rounded-circle d-flex align-items-center justify-content-center flex-shrink-0 kmt-search-icon-circle">
                            <i class="${item.icon}"></i>
                        </div>
                        <div>
                            <h6 class="mb-0 fw-bold" style="color: #5A0E24; font-size: 14px;">${item.title}</h6>
                            <small class="text-muted" style="font-size: 12px;">${item.desc}</small>
                        </div>
                    </div>
                    <span class="badge rounded-pill px-3 py-2 kmt-search-open-badge">
                        Open <i class="fas fa-arrow-right ms-1"></i>
                    </span>
                </a>
            `).join("");
        }

        searchInput.addEventListener("input", function () {
            renderSearchResults(this.value);
        });

        searchInput.addEventListener("keydown", function (e) {
            if (e.key === "Enter") {
                e.preventDefault();
                const firstResult = resultsList.querySelector("a.kmt-search-result-item");
                if (firstResult) {
                    window.location.href = firstResult.getAttribute("href");
                }
            }
        });

        clearBtn.addEventListener("click", function () {
            searchInput.value = "";
            renderSearchResults("");
            searchInput.focus();
        });

        searchModalEl.addEventListener("shown.bs.modal", function () {
            searchInput.value = "";
            renderSearchResults("");
            searchInput.focus();
        });
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", initKmtGlobalSearch);
    } else {
        initKmtGlobalSearch();
    }
})();