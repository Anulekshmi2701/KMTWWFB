(function () {
    // 1. Vehicle Preloader & Sticky Navbar CSS
    if (!document.getElementById("kmtCommonComponentStyle")) {
        const style = document.createElement("style");
        style.id = "kmtCommonComponentStyle";
        style.innerHTML = `
            /* Vehicle Preloader Styles */
            .kmt-vehicle-loader {
                position: relative;
                width: 180px;
                height: 75px;
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: flex-end;
                overflow: hidden;
            }
            .kmt-bus-bounce {
                position: relative;
                font-size: 42px;
                color: #124D1C;
                animation: kmtVehicleBounce 0.45s infinite alternate ease-in-out;
                margin-bottom: 4px;
            }
            .kmt-bus-bounce i {
                filter: drop-shadow(0 4px 6px rgba(18, 77, 28, 0.25));
            }
            .kmt-wind-line {
                position: absolute;
                left: -24px;
                height: 3px;
                background-color: #E4B028;
                border-radius: 4px;
                animation: kmtWindMove 0.6s infinite linear;
            }
            .kmt-wind-line.line-1 {
                top: 14px;
                width: 18px;
            }
            .kmt-wind-line.line-2 {
                top: 24px;
                width: 12px;
                animation-delay: 0.2s;
            }
            .kmt-road-track {
                width: 100%;
                height: 6px;
                background-color: #5A0E24;
                border-radius: 10px;
                position: relative;
                overflow: hidden;
            }
            .kmt-road-dashes {
                position: absolute;
                top: 2px;
                left: 0;
                width: 200%;
                height: 2px;
                background-image: linear-gradient(to right, #FAF3E1 50%, transparent 50%);
                background-size: 24px 2px;
                animation: kmtRoadScroll 0.55s linear infinite;
            }
            @keyframes kmtVehicleBounce {
                0% { transform: translateY(0px) rotate(-1deg); }
                100% { transform: translateY(-4px) rotate(1deg); }
            }
            @keyframes kmtRoadScroll {
                0% { transform: translateX(0); }
                100% { transform: translateX(-24px); }
            }
            @keyframes kmtWindMove {
                0% { opacity: 1; transform: translateX(0); }
                100% { opacity: 0; transform: translateX(-14px); }
            }

            /* Sticky Header Styles */
            #kmtCommonHeader {
                position: sticky !important;
                top: 0 !important;
                z-index: 1035 !important;
                width: 100%;
                background-color: #ffffff;
                transition: box-shadow 0.25s ease;
            }
            #kmtCommonHeader.is-scrolled {
                box-shadow: 0 4px 18px rgba(0, 0, 0, 0.12) !important;
            }
        `;
        document.head.appendChild(style);
    }

    // 2. Replace existing #spinner (or inject at top of body) with Vehicle Preloader
    const preloaderHTML = `
    <!-- Vehicle Preloader Start -->
    <div id="spinner" class="show position-fixed translate-middle w-100 vh-100 top-50 start-50 d-flex flex-column align-items-center justify-content-center" style="background-color: #FFFDF8; z-index: 99999;">
        <div class="kmt-vehicle-loader">
            <!-- Animated Vehicle -->
            <div class="kmt-bus-bounce">
                <i class="fas fa-bus-alt"></i>
                <span class="kmt-wind-line line-1"></span>
                <span class="kmt-wind-line line-2"></span>
            </div>
            <!-- Moving Road Track -->
            <div class="kmt-road-track">
                <div class="kmt-road-dashes"></div>
            </div>
        </div>
    </div>
    <!-- Vehicle Preloader End -->
    `;

    const existingSpinner = document.getElementById("spinner");
    if (existingSpinner) {
        existingSpinner.outerHTML = preloaderHTML;
    } else if (document.body) {
        document.body.insertAdjacentHTML("afterbegin", preloaderHTML);
    }

    // Automatically hide spinner smoothly after page finishes loading (fallback if main.js runs earlier)
    window.addEventListener("load", function () {
        setTimeout(function () {
            const sp = document.getElementById("spinner");
            if (sp) sp.classList.remove("show");
        }, 350);
    });

    // 3. Common Topbar & Navbar HTML
    const commonHeaderHTML = `
    <!-- Topbar Start -->
    <div class="container-fluid px-3 px-lg-5 py-1 py-lg-0" style="background-color: #5A0E24;">
        <div class="row gx-0 align-items-center">
            <div class="col-6 col-lg-6 text-start">
                <div class="d-flex align-items-center">
                    <a href="mailto:motor.worker@gmail.com" class="me-4 d-none d-md-inline-block" style="color: #FAF3E1;">
                        <i class="fas fa-envelope me-2" style="color: #E4B028;"></i>motor.worker@gmail.com
                    </a>
                    <a href="tel:04742742818" class="me-0 small" style="color: #FAF3E1;">
                        <i class="fas fa-phone-alt me-1 me-lg-2" style="color: #E4B028;"></i>0474-2742818
                    </a>
                </div>
            </div>

            <div class="col-6 col-lg-6 text-end">
                <div class="d-inline-flex align-items-center social-icons" style="height: 40px;">
                    <a class="btn btn-sm btn-outline-light btn-square rounded-circle me-2 d-none d-lg-inline-flex" href="https://x.com/KMTWWFB" target="_blank" rel="noopener noreferrer" aria-label="Twitter / X"><i class="fab fa-twitter fw-normal"></i></a>
                    <a class="btn btn-sm btn-outline-light btn-square rounded-circle me-2 d-none d-lg-inline-flex" href="https://www.facebook.com/KeralaMotorTransportWorkersWelfareFundBoard" target="_blank" rel="noopener noreferrer" aria-label="Facebook"><i class="fab fa-facebook-f fw-normal"></i></a>
                    <a class="btn btn-sm btn-outline-light btn-square rounded-circle me-2 d-none d-lg-inline-flex" href="https://www.instagram.com/kmtwwfb/" target="_blank" rel="noopener noreferrer" aria-label="Instagram"><i class="fab fa-instagram fw-normal"></i></a>
                    <a class="btn btn-sm btn-outline-light btn-square rounded-circle d-none d-lg-inline-flex" href="https://www.youtube.com/@KMTWWFB" target="_blank" rel="noopener noreferrer" aria-label="YouTube"><i class="fab fa-youtube fw-normal"></i></a>
                </div>
            </div>
        </div>
    </div>
    <!-- Topbar End -->

    <!-- Navbar Start (Sticky on Scroll) -->
    <div id="kmtStickyNavbarWrap" class="container-fluid nav-bar p-0 bg-white">
        <nav class="navbar navbar-expand-lg navbar-light bg-white px-4 px-lg-5 py-3 py-lg-0">
            <a href="index.html" class="navbar-brand p-0">
                <h1 class="display-8 m-0" style="color: #124D1C;">
                    <img src="img/logo.png" class="img-fluid" alt="KMTWWFB logo">KMTWWFB
                </h1>
            </a>
            <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarCollapse">
                <span class="fa fa-bars"></span>
            </button>
            <div class="collapse navbar-collapse" id="navbarCollapse">
                <div class="navbar-nav ms-auto py-0">
                    <a href="index.html" class="nav-item nav-link">Home</a>
                    <a href="about.html" class="nav-item nav-link">About</a>
                    <a href="gallery.html" class="nav-item nav-link">Gallery</a>
                    <a href="welfare.html" class="nav-item nav-link">Welfare Benefits</a>
                    <a href="contact.html" class="nav-item nav-link">Contact</a>
                </div>
               
                <a href="login.html" class="btn rounded-pill py-2 px-4 px-lg-3 mb-3 mb-md-3 mb-lg-0" style="background-color: #124D1C; color: #FFFFFF;">ADMIN LOGIN</a>
                
                <button type="button" class="btn btn-md-square mb-3 mb-md-3 mb-lg-0 ms-lg-3" data-bs-toggle="modal" data-bs-target="#searchModal" style="background-color: #124D1C; color: #E4B028;">
                    <i class="fas fa-search"></i>
                </button>
            </div>
        </nav>
    </div>
    <!-- Navbar End -->
    `;

    // 4. Inject into placeholder and auto-highlight current active page
    const headerPlaceholder = document.getElementById("kmtCommonHeader");
    if (headerPlaceholder) {
        headerPlaceholder.innerHTML = commonHeaderHTML;

        const currentPage = window.location.pathname.split("/").pop().toLowerCase() || "index.html";
        headerPlaceholder.querySelectorAll(".navbar-nav .nav-link").forEach(link => {
            const linkHref = (link.getAttribute("href") || "").toLowerCase();
            if (linkHref === currentPage) {
                link.classList.add("active");
            } else {
                link.classList.remove("active");
            }
        });

        window.addEventListener("scroll", function () {
            if (window.scrollY > 20) {
                headerPlaceholder.classList.add("is-scrolled");
            } else {
                headerPlaceholder.classList.remove("is-scrolled");
            }
        }, { passive: true });
    }
})();