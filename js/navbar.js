(function () {
    // 1. Common Topbar & Navbar HTML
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

    // 2. Sticky CSS (Keeps Navbar pinned to top on scroll with subtle shadow)
    if (!document.getElementById("kmtStickyNavbarStyle")) {
        const style = document.createElement("style");
        style.id = "kmtStickyNavbarStyle";
        style.innerHTML = `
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

    // 3. Inject into placeholder and auto-highlight current active page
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

        // Add subtle shadow when user scrolls down
        window.addEventListener("scroll", function () {
            if (window.scrollY > 20) {
                headerPlaceholder.classList.add("is-scrolled");
            } else {
                headerPlaceholder.classList.remove("is-scrolled");
            }
        }, { passive: true });
    }
})();