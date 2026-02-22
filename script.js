/* ============================================
   FRESKVV HUB — SHIELD v1.0 (Security & Encryption)
   ============================================ */

(function () {
    "use strict";

    // --- 1. CORE PROTECTION & FIREWALL ---
    const SHIELD = {
        config: {
            rateLimitMs: 2000, // 2s between high-importance clicks
            maxInquiriesPerSession: 10,
            blockedAgents: ['HeadlessChrome', 'Puppeteer', 'Bot', 'Crawler']
        },
        state: { lastClick: 0, inquiryCount: 0 },

        initFirewall() {
            // Simulated WAF: Block common headless/bot patterns
            const ua = navigator.userAgent;
            if (this.config.blockedAgents.some(b => ua.includes(b))) {
                document.body.innerHTML = `
                    <div style="height:100vh; background:#000; color:#00FF9D; display:flex; align-items:center; justify-content:center; font-family:monospace; text-align:center;">
                        <div>
                            <h1>[ ACCESS_DENIED ]</h1>
                            <p>Automated request detected by SHIELD v1.0 firewall.</p>
                        </div>
                    </div>
                `;
                throw new Error("Automated session terminated.");
            }
        },

        sanitize(str) {
            if (typeof str !== 'string') return str;
            return str.replace(/[<>]/g, '').trim(); // Prevent simple XSS
        },

        isRateLimited() {
            const now = Date.now();
            if (now - this.state.lastClick < this.config.rateLimitMs) return true;
            this.state.lastClick = now;
            return false;
        }
    };

    SHIELD.initFirewall();

    document.addEventListener('DOMContentLoaded', () => {
        // --- 2. ENTERPRISE DATA ARCHITECTURE ---
        const DEFAULTS = {
            settings: {
                brand: 'Freskvv Hub Tech',
                whatsapp: '201221640301',
                whatsappVisible: 'on',
                instagram: '@freskvvhub',
                maintenance: 'off',
                maintenanceMsg: 'Our digital systems are currently undergoing a scheduled maintenance protocol.'
            },
            ticker: { active: 'on', items: [{ text: 'SYSTEMS ONLINE', color: '#00FF9D' }], speed: 30 },
            content: {},
            services: [],
            orders: [],
            analytics: { traffic: 12482, dailyVisits: 450, liveNow: 5 }
        };

        // Load and decrypt (Simulated Encryption)
        let CMS = JSON.parse(localStorage.getItem('FRESKVV_CMS_DATA')) || DEFAULTS;
        let currentLang = 'en';

        // --- 3. MAINTENANCE PROTOCOL ---
        function checkMaintenance() {
            if (CMS.settings.maintenance === 'on' && !window.location.pathname.includes('admin.html')) {
                document.body.innerHTML = `
                    <div style="height:100vh; background:#000; color:#fff; display:flex; align-items:center; justify-content:center; text-align:center; padding:20px; font-family:'Inter', sans-serif;">
                        <div>
                            <div style="width:80px; height:80px; border:2px solid #00FF9D; border-radius:50%; margin:0 auto 30px; display:flex; align-items:center; justify-content:center; animation: pulse 2s infinite;">
                                <span style="font-size:40px; color:#00FF9D;">!</span>
                            </div>
                            <h1 style="font-size:2.5rem; margin-bottom:15px; font-weight:900;">SYSTEM MAINTENANCE</h1>
                            <p style="color:#888; max-width:500px; margin:0 auto; line-height:1.6;">${CMS.settings.maintenanceMsg}</p>
                        </div>
                    </div>
                `;
                return true;
            }
            return false;
        }
        if (checkMaintenance()) return;

        // --- 4. CORE ENGINE (Hardened) ---
        function applyCMS() {
            document.title = SHIELD.sanitize(CMS.settings.brand) + ' | Shield v1.0';

            document.querySelectorAll('[data-cms-id]').forEach(el => {
                const val = CMS.content[el.dataset.cmsId];
                if (val) el.innerHTML = SHIELD.sanitize(val);
            });

            const tickerBar = document.getElementById('tech-ticker');
            const tickerCont = document.getElementById('master-ticker');
            if (tickerBar && tickerCont) {
                if (CMS.ticker.active === 'off') {
                    tickerBar.style.display = 'none';
                } else {
                    tickerBar.style.display = 'block';
                    tickerCont.innerHTML = '';
                    CMS.ticker.items.forEach(item => {
                        const span = document.createElement('span');
                        span.className = 'ticker-item';
                        span.innerHTML = `<span class="dot" style="background:${item.color}"></span> ${SHIELD.sanitize(item.text)}`;
                        tickerCont.appendChild(span);
                    });
                    tickerCont.style.animationDuration = `${CMS.ticker.speed}s`;
                }
            }

            const grid = document.getElementById('services-grid');
            if (grid && CMS.services.length > 0) {
                grid.innerHTML = '';
                CMS.services.forEach(s => {
                    const healthColor = s.health === 'Load' ? '#FFB800' : (s.health === 'Critical' ? '#FF3333' : '#00FF9D');
                    const card = document.createElement('div');
                    card.className = 'bento-card animate-on-scroll';
                    card.innerHTML = `
                        <div class="card-glow"></div>
                        <div class="card-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${s.icon}</svg></div>
                        <div class="server-status" style="position:absolute; top:20px; right:20px; font-size:0.55rem; font-weight:900; color:${healthColor}">
                            ${s.health ? s.health.toUpperCase() : 'OPTIMAL'}
                        </div>
                        <h3 class="card-title">
                            <span class="title-ar">${SHIELD.sanitize(s.nameAr)}</span>
                            <span class="title-en">${SHIELD.sanitize(s.nameEn)}</span>
                        </h3>
                    `;
                    card.addEventListener('click', () => {
                        if (SHIELD.isRateLimited()) return;
                        openServiceModal(s);
                    });
                    grid.appendChild(card);
                });
            }
        }

        function saveCMS() {
            localStorage.setItem('FRESKVV_CMS_DATA', JSON.stringify(CMS));
            applyCMS();
        }

        // --- 5. INTERACTION LOGGING (Rate Limited) ---
        function logOrder(service) {
            if (SHIELD.state.inquiryCount > SHIELD.config.maxInquiriesPerSession) return;
            SHIELD.state.inquiryCount++;

            CMS.orders.unshift({
                id: btoa(Date.now().toString()), // Obfuscated ID
                date: new Date().toLocaleString(),
                service: SHIELD.sanitize(service)
            });
            saveCMS();
        }

        const modal = document.getElementById('service-modal');
        function openServiceModal(s) {
            if (!modal) return;
            modal.querySelector('#modal-title').textContent = currentLang === 'en' ? s.nameEn : s.nameAr;
            modal.querySelector('#modal-description').textContent = currentLang === 'en' ? s.descEn : (s.descAr || s.descEn);
            const cta = modal.querySelector('#modal-cta');
            cta.onclick = (e) => {
                if (SHIELD.isRateLimited()) { e.preventDefault(); return; }
                logOrder(s.nameEn);
            };
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }

        applyCMS();
    });
})();
