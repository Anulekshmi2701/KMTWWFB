(function () {
    // 1. CSS for Maroon Strip, Road Track, Roadside Trees & Large Driving Autorickshaw
    if (!document.getElementById("kmtFooterMarqueeStyle")) {
        const style = document.createElement("style");
        style.id = "kmtFooterMarqueeStyle";
        style.innerHTML = `
            .kmt-auto-marquee-strip {
                position: relative;
                width: 100%;
                height: 66px;
                background: linear-gradient(90deg, #470a1c 0%, #5A0E24 50%, #470a1c 100%);
                border-top: 2px solid #E4B028;
                overflow: hidden;
                display: flex;
                align-items: flex-end;
                z-index: 5;
            }

            /* Asphalt Road Track at the Bottom */
            .kmt-footer-road-track {
                position: absolute;
                bottom: 0;
                left: 0;
                width: 100%;
                height: 15px;
                background: linear-gradient(180deg, #2b2d2f 0%, #18191a 100%);
                border-top: 2px solid #E4B028;
                z-index: 5;
                overflow: hidden;
            }

            /* Center White Dashed Road Markings */
            .kmt-footer-road-track::after {
                content: "";
                position: absolute;
                top: 50%;
                left: 0;
                transform: translateY(-50%);
                width: 200%;
                height: 2px;
                background-image: linear-gradient(to right, rgba(255, 255, 255, 0.85) 50%, transparent 50%);
                background-size: 32px 2px;
                animation: kmtRoadMarkScroll 1.2s linear infinite;
            }

            @keyframes kmtRoadMarkScroll {
                0% { transform: translate(0, -50%); }
                100% { transform: translate(-32px, -50%); }
            }

            /* Roadside Trees Row (Standing right behind the road curb) */
            .kmt-roadside-trees {
                position: absolute;
                bottom: 14px;
                left: 0;
                width: 100%;
                height: 48px;
                display: flex;
                align-items: flex-end;
                justify-content: space-around;
                padding: 0 24px;
                pointer-events: none;
                z-index: 4;
                opacity: 0.9;
            }
            .kmt-tree-item {
                display: inline-flex;
                align-items: flex-end;
                flex-shrink: 0;
            }

            /* Large Driving Autorickshaw (Wheels rolling on the road track) */
            .kmt-driving-auto {
                position: absolute;
                bottom: 6px;
                left: -110px;
                display: inline-flex;
                align-items: center;
                z-index: 6;
                pointer-events: none;
                animation: kmtAutoDriveAcross 13s linear infinite, kmtAutoEngineVib 0.28s ease-in-out infinite alternate;
            }
            .kmt-driving-auto svg {
                width: 68px;
                height: 42px;
                filter: drop-shadow(0 3px 5px rgba(0, 0, 0, 0.6));
            }
            /* Headlight Beam Effect */
            .kmt-auto-headlight {
                width: 46px;
                height: 18px;
                background: linear-gradient(90deg, rgba(255, 230, 128, 0.82) 0%, rgba(255, 230, 128, 0) 100%);
                clip-path: polygon(0 35%, 100% 0%, 100% 100%, 0 65%);
                margin-left: -3px;
            }

            @keyframes kmtAutoDriveAcross {
                0% { left: -120px; }
                100% { left: calc(100% + 60px); }
            }
            @keyframes kmtAutoEngineVib {
                0% { transform: translateY(0px); }
                100% { transform: translateY(-2px); }
            }
        `;
        document.head.appendChild(style);
    }

    // Reusable SVG Trees (Green Leafy Tree & Kerala Coconut Palm)
    const leafyTreeSVG = `
        <svg width="32" height="42" viewBox="0 0 32 42" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="14" y="25" width="4" height="17" rx="1.5" fill="#7c4a21"/>
            <circle cx="16" cy="17" r="10" fill="#1b6b28"/>
            <circle cx="10" cy="20" r="7" fill="#124D1C"/>
            <circle cx="22" cy="20" r="7" fill="#238232"/>
            <circle cx="16" cy="11" r="6.5" fill="#2d963e"/>
        </svg>`;

    const coconutPalmSVG = `
        <svg width="34" height="46" viewBox="0 0 34 46" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M16 46C16.5 34 15 24 17 14" stroke="#8a5629" stroke-width="3.2" stroke-linecap="round"/>
            <path d="M17 14C11 10 6 12 3 16" stroke="#238232" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M17 14C12 8 7 8 4 10" stroke="#2d963e" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M17 14C23 10 28 12 31 16" stroke="#238232" stroke-width="2.4" stroke-linecap="round"/>
            <path d="M17 14C22 8 27 8 30 10" stroke="#2d963e" stroke-width="2.2" stroke-linecap="round"/>
            <path d="M17 14C15 8 17 5 19 4" stroke="#1b6b28" stroke-width="2.2" stroke-linecap="round"/>
        </svg>`;

    const treesRowHTML = Array.from({ length: 8 }, (_, idx) => `
        <span class="kmt-tree-item ${idx % 2 === 1 ? 'd-none d-sm-inline-flex' : ''}">
            ${idx % 2 === 0 ? coconutPalmSVG : leafyTreeSVG}
        </span>
    `).join("");

    const commonFooterHTML = `
    <!-- Footer Start -->
    <div class="container-fluid footer py-5 wow fadeIn" data-wow-delay="0.2s">
        <div class="container py-5">
            <div class="row g-5">
                <div class="col-md-6 col-lg-6 col-xl-3">
                    <div class="footer-item d-flex flex-column">
                        <h4 class="text-secondary mb-4">Contact Us</h4>
                        <a href="#"><i class="fa fa-map-marker-alt me-2"></i> Office of the Chief Executive Officer, KMTWWFB, Jayam Building, MWRA, Mundakkal West, Kollam-691001</a>
                        <a href="tel:04742742818"><i class="fas fa-phone me-2"></i> 0474-2742818</a>
                        <a href="tel:04742741288"><i class="fas fa-phone me-2"></i> 0474-2741288</a>
                        <a href="mailto:motor.worker@gmail.com"><i class="fas fa-envelope me-2"></i> motor.worker@gmail.com</a>
                    </div>
                </div>
                
                <div class="col-md-6 col-lg-6 col-xl-3">
                    <div class="footer-item d-flex flex-column">
                        <h4 class="text-secondary mb-4">Useful Links</h4>
                        <a href="https://kmtwwfb.kerala.gov.in/index.php" target="_blank" rel="noopener noreferrer"><i class="fas fa-angle-right me-2"></i> Online Service Portal</a>
                        <a href="https://kmtwwfb.kerala.gov.in/index.php#about" target="_blank" rel="noopener noreferrer"><i class="fas fa-angle-right me-2"></i> About us</a>
                        <a href="https://kmtwwfb.kerala.gov.in/index.php/onlineservice/services" target="_blank" rel="noopener noreferrer"><i class="fas fa-angle-right me-2"></i> Services</a>
                        <a href="https://kmtwwfb.kerala.gov.in/index.php/onlineservice/help-videos" target="_blank" rel="noopener noreferrer"><i class="fas fa-angle-right me-2"></i> Help Videos</a>
                        <a href="https://kmtwwfb.kerala.gov.in/index.php/onlineservice/employerLogin" target="_blank" rel="noopener noreferrer"><i class="fas fa-angle-right me-2"></i> Employer Login</a>
                        <a href="https://kmtwwfb.kerala.gov.in/index.php/login" target="_blank" rel="noopener noreferrer"><i class="fas fa-angle-right me-2"></i> Official Login</a>
                    </div>
                </div>

                <div class="col-md-6 col-lg-6 col-xl-3">
                    <div class="footer-item d-flex flex-column">
                        <h4 class="text-secondary mb-4">Policies</h4>
                        <a href="https://kmtwwfb.kerala.gov.in/index.php/privacypolicy" target="_blank" rel="noopener noreferrer"><i class="fas fa-angle-right me-2"></i> Privacy policy</a>
                        <a href="https://kmtwwfb.kerala.gov.in/index.php/refundpolicy" target="_blank" rel="noopener noreferrer"><i class="fas fa-angle-right me-2"></i> Refund policy</a>
                        <a href="https://kmtwwfb.kerala.gov.in/index.php/termsandcondition" target="_blank" rel="noopener noreferrer"><i class="fas fa-angle-right me-2"></i> Terms and Condition</a>
                        <a href="#feedbackForm"><i class="fas fa-angle-right me-2"></i> Feedback</a>
                    </div>
                </div>

                <!-- Feedback -->
                <div class="col-md-6 col-lg-6 col-xl-3">
                    <div class="footer-item">
                        <h4 class="text-secondary mb-4">Feedback</h4>
                        <form id="feedbackForm" action="submit_feedback.php" method="post">
                            <!-- Star rating -->
                            <div class="star-rating mb-3">
                                <input type="radio" id="star5" name="rating" value="5" required><label for="star5" title="Excellent"><i class="fas fa-star"></i></label>
                                <input type="radio" id="star4" name="rating" value="4"><label for="star4" title="Good"><i class="fas fa-star"></i></label>
                                <input type="radio" id="star3" name="rating" value="3"><label for="star3" title="Average"><i class="fas fa-star"></i></label>
                                <input type="radio" id="star2" name="rating" value="2"><label for="star2" title="Poor"><i class="fas fa-star"></i></label>
                                <input type="radio" id="star1" name="rating" value="1"><label for="star1" title="Very poor"><i class="fas fa-star"></i></label>
                            </div>
                            <input type="text" name="name" class="form-control border-0 mb-3 py-2" placeholder="Your name" required>
                            <textarea name="message" class="form-control border-0 mb-3" rows="3" placeholder="Your feedback" required></textarea>
                            <button type="submit" class="btn btn-primary rounded-pill px-4 py-2">Submit</button>
                            <p id="feedbackMsg" class="text-white mt-2 mb-0" style="display:none;">Thank you for your feedback!</p>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    </div>
    <!-- Footer End -->

    <!-- Maroon Driving Autorickshaw, Roadside Trees & Road Track Strip -->
    <div class="kmt-auto-marquee-strip">
        <!-- Spaced Trees & Coconut Palms Background -->
        <div class="kmt-roadside-trees" aria-hidden="true">
            ${treesRowHTML}
        </div>

        <!-- Asphalt Road Track with Moving White Dashes -->
        <div class="kmt-footer-road-track" aria-hidden="true"></div>

        <!-- Driving Autorickshaw -->
        <div class="kmt-driving-auto" aria-hidden="true">
            <svg viewBox="0 0 64 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                <!-- Black Canopy Top -->
                <path d="M12 8C12 5.5 14 4 17 4H37C41 4 44 7 46 14L49 22H10V11C10 9.3 10.9 8 12 8Z" fill="#1F2421"/>
                <!-- Yellow Body -->
                <path d="M8 20H52C54.5 20 56 21.8 56 24V29C56 30.5 54.8 31.5 53.3 31.5H9.5C8.1 31.5 7 30.4 7 29V21.5C7 20.6 7.4 20 8 20Z" fill="#F4B41A"/>
                <!-- Passenger & Driver Window Cutouts -->
                <rect x="14" y="8" width="11" height="10" rx="2" fill="#FAF3E1"/>
                <rect x="28" y="8" width="10" height="10" rx="2" fill="#FAF3E1"/>
                <path d="M40 8H43.5L46.5 18H40V8Z" fill="#E0F2FE"/>
                <!-- Headlight -->
                <circle cx="55.5" cy="23.5" r="2" fill="#FFF59D"/>
                <!-- Rear & Front Wheels -->
                <circle cx="16" cy="32" r="5.5" fill="#181818" stroke="#FAF3E1" stroke-width="1.2"/>
                <circle cx="16" cy="32" r="2" fill="#E4B028"/>
                <circle cx="48" cy="32" r="5.5" fill="#181818" stroke="#FAF3E1" stroke-width="1.2"/>
                <circle cx="48" cy="32" r="2" fill="#E4B028"/>
            </svg>
            <div class="kmt-auto-headlight"></div>
        </div>
    </div>

    <!-- Copyright Start -->
    <div class="container-fluid copyright py-4">
        <div class="container">
            <div class="row g-4 align-items-center">
                <div class="col-md-6 text-center text-md-start mb-md-0">
                    <span class="text-white"><a href="index.html" class="border-bottom text-white"><i class="fas fa-copyright text-light me-2"></i>KMTWWFB</a>, All rights reserved. Copyright IT CELL.</span>
                </div>
                <div class="col-md-6 text-center text-md-end text-white">
                    Designed By <a class="border-bottom text-white">KMTWWFB IT CELL</a> 
                </div>
            </div>
        </div>
    </div>
    <!-- Copyright End -->

    <!-- Back to Top -->
    <a href="#" class="btn btn-primary btn-lg-square back-to-top"><i class="fa fa-arrow-up"></i></a>
    `;

    // Inject Footer into placeholder
    const footerPlaceholder = document.getElementById("kmtCommonFooter");
    if (footerPlaceholder) {
        footerPlaceholder.innerHTML = commonFooterHTML;

        // Handle Feedback Form Submission smoothly
        const feedbackForm = document.getElementById("feedbackForm");
        const feedbackMsg = document.getElementById("feedbackMsg");

        if (feedbackForm) {
            feedbackForm.addEventListener("submit", function (e) {
                e.preventDefault();
                const formData = new FormData(feedbackForm);

                fetch("submit_feedback.php", {
                    method: "POST",
                    body: formData
                })
                .catch(() => { /* Works even in static HTML preview */ })
                .finally(() => {
                    if (feedbackMsg) {
                        feedbackMsg.style.display = "block";
                    }
                    feedbackForm.reset();
                    setTimeout(() => {
                        if (feedbackMsg) feedbackMsg.style.display = "none";
                    }, 4000);
                });
            });
        }
    }
})();