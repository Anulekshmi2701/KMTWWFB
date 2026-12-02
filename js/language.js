document.addEventListener("DOMContentLoaded", function () {
    const exactTerms = {
        en: {
            home: "Home",
            about: "About",
            gallery: "Gallery",
            welfare: "Welfare Benefits",
            contact: "Contact",
            login: "ADMIN LOGIN"
        },
        ml: {
            home: "ഹോം",
            about: "ഞങ്ങളെക്കുറിച്ച്",
            gallery: "ഗാലറി",
            welfare: "ക്ഷേമ പദ്ധതികൾ",
            contact: "ബന്ധപ്പെടുക",
            login: "അഡ്മിൻ ലോഗിൻ"
        }
    };

    function applyExactNavbarTerms(lang) {
        const activeLang = lang === "ml" ? "ml" : "en";
        document.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
            const href = (link.getAttribute("href") || "").toLowerCase();
            link.classList.add("notranslate");
            if (href.includes("index.html")) link.textContent = exactTerms[activeLang].home;
            else if (href.includes("about.html")) link.textContent = exactTerms[activeLang].about;
            else if (href.includes("gallery.html")) link.textContent = exactTerms[activeLang].gallery;
            else if (href.includes("welfare.html")) link.textContent = exactTerms[activeLang].welfare;
            else if (href.includes("contact.html")) link.textContent = exactTerms[activeLang].contact;
        });

        const adminBtn = document.querySelector('a[href="login.html"]');
        if (adminBtn) {
            adminBtn.classList.add("notranslate");
            adminBtn.textContent = exactTerms[activeLang].login;
        }
    }

    // Remove old button/dropdown if present
    const oldBtn = document.getElementById("kmtLangToggleBtn");
    if (oldBtn) oldBtn.remove();
    const oldWrap = document.getElementById("kmtLangSelectWrap");
    if (oldWrap) oldWrap.remove();

    // Inject Compact Custom Dropdown into Topbar Right (.social-icons)
    const topbarRight = document.querySelector(".social-icons");

    const langWrap = document.createElement("div");
    langWrap.id = "kmtLangSelectWrap";
    langWrap.className = "ms-2 ms-lg-3 notranslate kmt-lang-wrapper";
    langWrap.innerHTML = `
        <button type="button" id="kmtLangTrigger" class="kmt-lang-trigger" aria-haspopup="listbox" aria-expanded="false">
            <span class="kmt-lang-icon-badge">
                <i class="fas fa-language"></i>
            </span>
            <span id="kmtLangCurrentText" class="kmt-lang-label">Language</span>
            <i class="fas fa-chevron-down kmt-lang-arrow"></i>
        </button>
        <ul id="kmtLangMenu" class="kmt-lang-menu" role="listbox">
            <li role="option" data-value="en" class="kmt-lang-item">English</li>
            <li role="option" data-value="ml" class="kmt-lang-item">മലയാളം</li>
        </ul>
    `;

    if (topbarRight) {
        topbarRight.appendChild(langWrap);
    }

    // Protect Brand, Icons & Step Numbers (01, 02, 03...) from broken translation
    function protectNonTranslatableElements() {
        document.querySelectorAll(".navbar-brand, .step-num, .fa, .fas, .fab, .far, .bi").forEach(el => {
            el.classList.add("notranslate");
        });
    }
    protectNonTranslatableElements();

    // Hidden Google Translate Element
    if (!document.getElementById("google_translate_element")) {
        const gtDiv = document.createElement("div");
        gtDiv.id = "google_translate_element";
        gtDiv.style.display = "none";
        document.body.appendChild(gtDiv);
    }

    // Topbar Dropdown CSS + Malayalam Alignment & Step Number Fixes
    const oldStyle = document.getElementById("kmtLangStyle");
    if (oldStyle) oldStyle.remove();

    const style = document.createElement("style");
    style.id = "kmtLangStyle";
    style.innerHTML = `
        .kmt-lang-wrapper {
            position: relative;
            display: inline-block;
            width: 118px;
            z-index: 1060;
            text-align: left;
        }
        .kmt-lang-trigger {
            width: 100%;
            height: 28px;
            background: linear-gradient(135deg, #FFFDF7 0%, #FAF0D7 100%);
            border: 1.5px solid #E4B028;
            border-radius: 50rem;
            padding: 2px 8px 2px 4px;
            display: flex;
            align-items: center;
            justify-content: space-between;
            box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
            transition: transform 0.2s ease, box-shadow 0.2s ease, background-color 0.2s ease;
            transform: rotate(0deg) scale(1);
            cursor: pointer;
        }
        .kmt-lang-trigger:hover {
            transform: rotate(0deg) scale(1.04);
            background: #ffffff;
            box-shadow: 0 4px 10px rgba(228, 176, 40, 0.4);
        }
        .kmt-lang-icon-badge {
            width: 20px;
            height: 20px;
            border-radius: 50%;
            background-color: #124D1C;
            color: #ffd66b;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            font-size: 10.5px;
            flex-shrink: 0;
        }
        .kmt-lang-label {
            color: #5A0E24;
            font-weight: 700;
            font-size: 11.5px;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            margin: 0 3px;
        }
        .kmt-lang-arrow {
            font-size: 9px;
            color: #5A0E24;
            flex-shrink: 0;
            transition: transform 0.25s ease;
        }
        .kmt-lang-wrapper.open .kmt-lang-arrow {
            transform: rotate(180deg);
            color: #124D1C;
        }
        .kmt-lang-menu {
            position: absolute;
            top: calc(100% + 6px);
            right: 0;
            width: 100%;
            background: #ffffff;
            border: 1.5px solid #E4B028;
            border-radius: 10px;
            box-shadow: 0 8px 20px rgba(0, 0, 0, 0.18);
            list-style: none;
            padding: 4px;
            margin: 0;
            display: none;
            overflow: hidden;
            z-index: 1065;
        }
        .kmt-lang-wrapper.open .kmt-lang-menu {
            display: block;
            animation: kmtDropFade 0.18s ease-out;
        }
        @keyframes kmtDropFade {
            from { opacity: 0; transform: translateY(-4px); }
            to { opacity: 1; transform: translateY(0); }
        }
        .kmt-lang-item {
            padding: 5px 8px;
            font-size: 12px;
            font-weight: 600;
            color: #124D1C;
            border-radius: 7px;
            cursor: pointer;
            text-align: center;
            transition: background-color 0.18s ease, color 0.18s ease;
        }
        .kmt-lang-item:hover,
        .kmt-lang-item.active {
            background-color: #124D1C;
            color: #ffd66b;
        }

        /* =========================================================
           MALAYALAM LAYOUT & STEP NUMBER ALIGNMENT FIX
           ========================================================= */
        html.translated-ltr .step-mini-card,
        body.kmt-ml-active .step-mini-card {
            height: 100% !important;
            min-height: 155px !important;
            padding: 16px 12px !important;
            display: flex !important;
            flex-direction: column !important;
            justify-content: flex-start !important;
            align-items: center !important;
            text-align: center !important;
        }
        .step-num {
            width: 36px !important;
            height: 36px !important;
            min-width: 36px !important;
            min-height: 36px !important;
            line-height: 36px !important;
            display: inline-flex !important;
            align-items: center !important;
            justify-content: center !important;
            overflow: hidden !important;
            white-space: nowrap !important;
            flex-shrink: 0 !important;
            margin-bottom: 10px !important;
        }
        html.translated-ltr .step-mini-card h6,
        body.kmt-ml-active .step-mini-card h6 {
            font-size: 13px !important;
            line-height: 1.45 !important;
            margin-top: 0 !important;
            margin-bottom: 6px !important;
            white-space: normal !important;
            word-break: break-word !important;
        }
        html.translated-ltr .step-mini-card p,
        body.kmt-ml-active .step-mini-card p {
            font-size: 11.5px !important;
            line-height: 1.45 !important;
            margin-bottom: 0 !important;
            white-space: normal !important;
        }

        /* Hide Google Translate Top Bar & Highlights */
        .goog-te-banner-frame.skiptranslate, 
        .goog-te-balloon-frame, 
        #goog-gt-tt, 
        .goog-tooltip, 
        .skiptranslate iframe { display: none !important; }
        body { top: 0px !important; position: static !important; }
        .goog-text-highlight { background-color: transparent !important; box-shadow: none !important; }
    `;
    document.head.appendChild(style);

    const triggerBtn = document.getElementById("kmtLangTrigger");
    const currentTextEl = document.getElementById("kmtLangCurrentText");
    const menuItems = document.querySelectorAll(".kmt-lang-item");

    function updateDropdownUI(lang) {
        if (!currentTextEl) return;
        if (lang === "ml") {
            currentTextEl.textContent = "മലയാളം";
            document.body.classList.add("kmt-ml-active");
        } else if (lang === "en") {
            currentTextEl.textContent = "English";
            document.body.classList.remove("kmt-ml-active");
        } else {
            currentTextEl.textContent = "Language";
            document.body.classList.remove("kmt-ml-active");
        }

        menuItems.forEach(item => {
            item.classList.toggle("active", item.getAttribute("data-value") === lang);
        });
    }

    // Keep Step Numbers (01, 02, 03, 04, 05) strictly intact & clean stray characters
    function cleanStrayArtifacts() {
        protectNonTranslatableElements();

        // Force exact 01, 02, 03... numbers inside every .step-num circle
        document.querySelectorAll(".step-mini-card").forEach((card, index) => {
            const numCircle = card.querySelector(".step-num");
            if (numCircle) {
                numCircle.classList.add("notranslate");
                const expectedNum = String(index + 1).padStart(2, "0");
                if (numCircle.textContent.trim() !== expectedNum) {
                    numCircle.textContent = expectedNum;
                }
            }
        });

        if (localStorage.getItem("kmt_site_lang") !== "ml") return;
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, null, false);
        let node;
        while ((node = walker.nextNode())) {
            if (/[\u0900-\u097F\u0400-\u04FF]/.test(node.nodeValue)) {
                node.nodeValue = node.nodeValue
                    .replace(/प्रिशे/g, "പരിശോധന")
                    .replace(/[\u0400-\u04FF]+/g, "")
                    .trim();
            }
        }
    }

    // Watch for dynamic content changes (e.g., switching schemes in welfare.html)
    const observer = new MutationObserver(() => {
        if (localStorage.getItem("kmt_site_lang") === "ml") {
            cleanStrayArtifacts();
        }
    });
    observer.observe(document.body, { childList: true, subtree: true });

    function triggerGoogleTranslate(lang) {
        localStorage.setItem("kmt_site_lang", lang);
        document.cookie = `googtrans=/en/${lang}; path=/;`;
        protectNonTranslatableElements();
        applyExactNavbarTerms(lang);
        updateDropdownUI(lang);

        let attempts = 0;
        const interval = setInterval(() => {
            const combo = document.querySelector(".goog-te-combo");
            if (combo) {
                combo.value = lang;
                combo.dispatchEvent(new Event("change"));
                clearInterval(interval);
                setTimeout(cleanStrayArtifacts, 800);
                setTimeout(cleanStrayArtifacts, 1800);
            }
            attempts++;
            if (attempts > 25) clearInterval(interval);
        }, 200);
    }

    window.googleTranslateElementInit = function () {
        new google.translate.TranslateElement({
            pageLanguage: 'en',
            includedLanguages: 'en,ml',
            autoDisplay: false
        }, 'google_translate_element');

        const savedLang = localStorage.getItem("kmt_site_lang");
        if (savedLang === "ml") {
            triggerGoogleTranslate("ml");
        }
    };

    const gtScript = document.createElement("script");
    gtScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    document.body.appendChild(gtScript);

    // Initialize state
    const savedLang = localStorage.getItem("kmt_site_lang");
    applyExactNavbarTerms(savedLang || "en");
    updateDropdownUI(savedLang || "");

    // Open/Close dropdown on click
    if (triggerBtn) {
        triggerBtn.addEventListener("click", function (e) {
            e.preventDefault();
            e.stopPropagation();
            const isOpen = langWrap.classList.toggle("open");
            triggerBtn.setAttribute("aria-expanded", isOpen);
        });
    }

    // Option selection
    menuItems.forEach(item => {
        item.addEventListener("click", function (e) {
            e.stopPropagation();
            const selectedLang = this.getAttribute("data-value");
            langWrap.classList.remove("open");
            if (triggerBtn) triggerBtn.setAttribute("aria-expanded", "false");

            if (selectedLang === "ml") {
                triggerGoogleTranslate("ml");
            } else if (selectedLang === "en") {
                localStorage.setItem("kmt_site_lang", "en");
                document.cookie = "googtrans=/en/en; path=/;";
                window.location.reload();
            }
        });
    });

    // Close dropdown when clicking outside
    document.addEventListener("click", function (e) {
        if (!langWrap.contains(e.target)) {
            langWrap.classList.remove("open");
            if (triggerBtn) triggerBtn.setAttribute("aria-expanded", "false");
        }
    });
});