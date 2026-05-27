document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================================================
       1. STICKY HEADER & SCROLL EFFECTS
       ========================================================================== */
    const header = document.querySelector('.header');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    /* ==========================================================================
       2. MOBILE MENU TOGGLE
       ========================================================================== */
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    mobileToggle.addEventListener('click', () => {
        mobileToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    /* ==========================================================================
       3. COUNT-UP STATS IN HERO
       ========================================================================== */
    const animateValue = (id, start, end, duration, suffix = '') => {
        const obj = document.getElementById(id);
        if (!obj) return;

        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);

            if (id === 'hero-stat-cpl') {
                const currentVal = progress * (end - start) + start;
                obj.innerHTML = currentVal.toFixed(1).replace('.', ',') + suffix;
            } else {
                const val = Math.floor(progress * (end - start) + start);
                obj.innerHTML = val.toLocaleString('ru-RU') + suffix;
            }
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    };

    // Trigger stats animation with a minor delay for visual intake
    setTimeout(() => {
        animateValue('hero-stat-conversions', 0, 1248, 2000);
        animateValue('hero-stat-cpl', 10, 6.2, 2000, ' €');
        animateValue('hero-stat-roas', 100, 420, 2000, '%');
    }, 500);

    /* ==========================================================================
       4. HERO SECTOR BADGES SELECTOR
       ========================================================================== */
    const badgeButtons = document.querySelectorAll('.badge-pill');
    const badgeContent = document.getElementById('badge-content-box');

    const sectorDetails = {
        ecommerce: {
            title: 'E-Commerce',
            text: 'Увеличиваю продажи в интернет-магазинах с помощью Performance Max и торговых кампаний. Настройка отслеживания чистой прибыли и рентабельности инвестиций в рекламу (ROAS).'
        },
        saas: {
            title: 'SaaS & IT',
            text: 'Оптимизирую кампании под привлечение целевых регистраций (Sign-ups), демо-звонков и платных подписок. Работа с когортным анализом и фокус на удержание LTV.'
        },
        b2b: {
            title: 'B2B Услуги',
            text: 'Обеспечиваю стабильный поток квалифицированных лидов (MQL/SQL). Настройка интеграции с CRM для обратной передачи офлайн-конверсий в Google Ads.'
        },
        realestate: {
            title: 'Недвижимость',
            text: 'Привлечение заявок высокой степени готовности на покупку квартир премиум и комфорт-класса. Настройка квизов и ремаркетинг с фокусом на уникальное ценностное предложение.'
        }
    };

    badgeButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Remove active classes
            badgeButtons.forEach(btn => btn.classList.remove('active'));

            // Add active class to current button
            button.classList.add('active');

            const target = button.getAttribute('data-target');
            const data = sectorDetails[target];

            // Fade-out, change text, fade-in
            badgeContent.style.opacity = 0;
            badgeContent.style.transform = 'translateY(4px)';

            setTimeout(() => {
                badgeContent.innerHTML = `<strong>${data.title}:</strong> ${data.text}`;
                badgeContent.style.opacity = 1;
                badgeContent.style.transform = 'translateY(0)';
            }, 250);
        });
    });

    /* ==========================================================================
       5. INTERACTIVE ROI CALCULATOR
       ========================================================================== */
    const rangeBudget = document.getElementById('range-budget');
    const rangeConversion = document.getElementById('range-conversion');
    const rangeTicket = document.getElementById('range-ticket');

    const displayBudget = document.getElementById('display-budget');
    const displayConversion = document.getElementById('display-conversion');
    const displayTicket = document.getElementById('display-ticket');

    const oldLeads = document.getElementById('calc-old-leads');
    const newLeads = document.getElementById('calc-new-leads');
    const oldCpa = document.getElementById('calc-old-cpa');
    const newCpa = document.getElementById('calc-new-cpa');
    const projectedRev = document.getElementById('calc-projected-revenue');

    // Функция для красивого форматирования валюты в евро
    const formatEuro = (value, maximumFractionDigits = 0) => {
        return value.toLocaleString('de-DE', {
            style: 'currency',
            currency: 'EUR',
            maximumFractionDigits: maximumFractionDigits
        });
    };

    const updateCalculator = () => {
        // В евро важны сотые доли (центы), поэтому для бюджета и чека лучше использовать parseFloat,
        // если ваши ползунки (range) поддерживают шаг меньше единицы (step="0.1" или step="0.01").
        const budget = parseFloat(rangeBudget.value);
        const currentConv = parseFloat(rangeConversion.value);
        const ticket = parseFloat(rangeTicket.value);

        // Update displays
        displayBudget.innerHTML = formatEuro(budget);
        displayConversion.innerHTML = currentConv.toFixed(1) + '%';
        displayTicket.innerHTML = formatEuro(ticket);

        // Calculations Formulation
        // Средняя стоимость клика в евро (например, 0.90 € вместо 75 рублей)
        const averageCpc = 0.90;
        const clicksCount = budget / averageCpc;

        // "Before" performance parameters
        const beforeLeads = Math.max(1, Math.round(clicksCount * (currentConv / 100)));

        // CPA в евро лучше оставлять с центами (2 знака после запятой)
        const beforeCpa = budget / beforeLeads;

        // "After" performance optimization predictions
        // 1. Optimized conversion grows by 85% due to expert copy, exact intent match & CRO
        const optimizedConv = currentConv * 1.85;
        // 2. CPC is lowered by 15% via quality scores
        const optimizedCpc = averageCpc * 0.85;
        const optimizedClicks = budget / optimizedCpc;

        const afterLeads = Math.round(optimizedClicks * (optimizedConv / 100));
        const afterCpa = budget / afterLeads;

        // Estimated revenue calculation
        // Average Lead-to-Deal close rate is 22%
        const averageCloseRate = 0.22;
        // Optimization increases qualification, raising close rate to 28%
        const optimizedCloseRate = 0.4;
        const afterDeals = afterLeads * optimizedCloseRate;
        const revenue = afterDeals * ticket;

        // Animate/Render values in outputs
        oldLeads.innerHTML = beforeLeads;
        newLeads.innerHTML = afterLeads;

        // Для CPA выводим 2 знака после запятой (центы), для общей выручки округляем до целых
        oldCpa.innerHTML = formatEuro(beforeCpa, 2);
        newCpa.innerHTML = formatEuro(afterCpa, 2);
        projectedRev.innerHTML = formatEuro(revenue, 0);
    };

    // Attach slider listeners
    if (rangeBudget && rangeConversion && rangeTicket) {
        const inputEvent = 'input';
        rangeBudget.addEventListener(inputEvent, updateCalculator);
        rangeConversion.addEventListener(inputEvent, updateCalculator);
        rangeTicket.addEventListener(inputEvent, updateCalculator);

        // Initial Calculation Trigger
        updateCalculator();
    }

    /* ==========================================================================
       6. CASE STUDIES TAB FILTER
       ========================================================================== */
    const tabButtons = document.querySelectorAll('.tab-btn');
    const caseCards = document.querySelectorAll('.case-card');

    tabButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active classes
            tabButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filter = btn.getAttribute('data-filter');

            caseCards.forEach(card => {
                const category = card.getAttribute('data-category');

                if (filter === 'all' || category === filter) {
                    card.style.display = 'flex';
                    setTimeout(() => {
                        card.style.opacity = 1;
                        card.style.transform = 'scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = 0;
                    card.style.transform = 'scale(0.95)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    /* ==========================================================================
       7. PLAYFUL DRAGGABLE RETRO GEOMETRIC SHAPES
       ========================================================================== */
    const canvasContainer = document.getElementById('shapes-canvas-container');
    const shapes = document.querySelectorAll('.interactive-shape');

    shapes.forEach(shape => {
        let isDragging = false;
        let startX, startY;
        let startLeft, startTop;

        // Gentle floating drift effect initial offset
        const randomRotate = Math.floor(Math.random() * 40) - 20;
        shape.style.transform = `rotate(${randomRotate}deg)`;

        const dragStart = (e) => {
            isDragging = true;
            shape.style.transition = 'none'; // Turn off transitions for smooth tracking

            // Normalize touch vs click
            const clientX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX;
            const clientY = e.type.startsWith('touch') ? e.touches[0].clientY : e.clientY;

            startX = clientX;
            startY = clientY;

            startLeft = shape.offsetLeft;
            startTop = shape.offsetTop;

            shape.style.zIndex = '10'; // Put current item on top

            // Add global drag movements
            document.addEventListener('mousemove', dragMove);
            document.addEventListener('touchmove', dragMove, { passive: false });
            document.addEventListener('mouseup', dragEnd);
            document.addEventListener('touchend', dragEnd);

            if (e.cancelable) e.preventDefault();
        };

        const dragMove = (e) => {
            if (!isDragging) return;

            const clientX = e.type.startsWith('touch') ? e.touches[0].clientX : e.clientX;
            const clientY = e.type.startsWith('touch') ? e.touches[0].clientY : e.clientY;

            const dx = clientX - startX;
            const dy = clientY - startY;

            let newLeft = startLeft + dx;
            let newTop = startTop + dy;

            // Boundaries constrain inside the canvas
            const maxLeft = canvasContainer.clientWidth - shape.clientWidth;
            const maxTop = canvasContainer.clientHeight - shape.clientHeight;

            newLeft = Math.max(0, Math.min(newLeft, maxLeft));
            newTop = Math.max(0, Math.min(newTop, maxTop));

            shape.style.left = `${newLeft}px`;
            shape.style.top = `${newTop}px`;

            if (e.cancelable) e.preventDefault();
        };

        const dragEnd = () => {
            isDragging = false;
            shape.style.transition = 'transform 0.3s ease-out';
            shape.style.zIndex = '1';

            document.removeEventListener('mousemove', dragMove);
            document.removeEventListener('touchmove', dragMove);
            document.removeEventListener('mouseup', dragEnd);
            document.removeEventListener('touchend', dragEnd);
        };

        // Attach listeners
        shape.addEventListener('mousedown', dragStart);
        shape.addEventListener('touchstart', dragStart, { passive: false });
    });

    /* ==========================================================================
       8. AUDIT CONTACT FORM HANDLING
       ========================================================================== */
    const auditForm = document.getElementById('audit-form');
    const formSuccess = document.getElementById('form-success');

    if (auditForm) {
        auditForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Simulate loading state on button
            const submitBtn = auditForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Отправка...';

            // Custom validation timeout simulation (1.2 seconds)
            setTimeout(() => {
                // Fade out form
                auditForm.style.transition = 'opacity 0.4s ease-out';
                auditForm.style.opacity = '0';

                setTimeout(() => {
                    auditForm.style.display = 'none';
                    formSuccess.style.display = 'block';
                }, 400);

            }, 1200);
        });
    }

    /* ==========================================================================
       9. FULLSCREEN CONTACT MODAL & TOAST NOTIFICATION LOGIC
       ========================================================================== */
    const modal = document.getElementById('contact-modal');
    const modalCloseBtn = document.getElementById('modal-close');
    const modalForm = document.getElementById('modal-audit-form');
    const toast = document.getElementById('toast-notification');
    
    // Select all CTA buttons pointing to #contact
    const ctaButtons = document.querySelectorAll('a[href="#contact"]');

    // Helper to calculate scrollbar width to prevent body layout shifts
    const getScrollbarWidth = () => {
        return window.innerWidth - document.documentElement.clientWidth;
    };

    const openModal = () => {
        const scrollbarWidth = getScrollbarWidth();
        document.documentElement.style.setProperty('--scrollbar-width', `${scrollbarWidth}px`);
        
        document.body.classList.add('modal-open');
        modal.classList.add('active');
        modal.setAttribute('aria-hidden', 'false');

        // Focus on first input with a tiny delay to allow scaling transition
        setTimeout(() => {
            const nameInput = document.getElementById('modal-form-name');
            if (nameInput) nameInput.focus();
        }, 300);
    };

    const closeModal = () => {
        modal.classList.remove('active');
        modal.setAttribute('aria-hidden', 'true');
        
        // Wait for transition to complete before restoring scroll
        setTimeout(() => {
            document.body.classList.remove('modal-open');
            document.documentElement.style.setProperty('--scrollbar-width', '0px');
        }, 400);
    };

    const triggerToast = () => {
        toast.classList.add('active');
        toast.setAttribute('aria-hidden', 'false');

        // Auto hide toast after 4 seconds
        setTimeout(() => {
            toast.classList.remove('active');
            toast.setAttribute('aria-hidden', 'true');
        }, 4000);
    };

    // Attach click triggers to CTAs
    ctaButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            openModal();
        });
    });

    // Close on button click
    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeModal);
    }

    // Close on backdrop overlay click
    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // Close on Escape key press
    window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeModal();
        }
    });

    // Handle form submission inside modal
    if (modalForm) {
        modalForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const submitBtn = modalForm.querySelector('button[type="submit"]');
            const originalBtnText = submitBtn.innerHTML;
            submitBtn.disabled = true;
            submitBtn.innerHTML = 'Отправка...';

            // Simulate form submission delay
            setTimeout(() => {
                // Close the modal
                closeModal();

                // Trigger toast notification
                setTimeout(() => {
                    triggerToast();
                }, 400);

                // Reset form elements
                setTimeout(() => {
                    modalForm.reset();
                    submitBtn.disabled = false;
                    submitBtn.innerHTML = originalBtnText;
                }, 600);

            }, 1200);
        });
    }
});
