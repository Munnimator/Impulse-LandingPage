(() => {
    const SCREENS = [
        {
            title: 'Dashboard & Momentum',
            tier: 'Free',
            desc: 'See the money you chose not to spend this week, tap "I didn\'t buy it" in one second, or hit "Help me decide" before checking out.',
        },
        {
            title: 'Quickly Log a Win',
            tier: 'Free',
            desc: 'Capture the amount right away with one-tap chips ($8, $20, $50, $100). Optional notes, mood, and wait timers can wait until later.',
        },
        {
            title: 'Impulse Rescue',
            tier: 'Free',
            desc: 'Slow down a loud buying urge with the guided 4-4-6 breathing reset and optional mood check—stop whenever you feel ready.',
        },
        {
            title: 'Plan a Shopping Session',
            tier: 'Free',
            desc: 'Add an optional store and a short intended list before walking in, so planned buys stay clear and off-list urges stand out.',
        },
        {
            title: 'Choose a Specific Feeling',
            tier: 'Free',
            desc: 'Pinpoint whether an urge came from stress, boredom, or fatigue using a visual feeling wheel instead of staring at a blank text box.',
        },
        {
            title: 'Mood Check-ins & Guidance',
            tier: 'Free',
            desc: 'Spot which emotional states show up alongside spending urges with 14 days of mood history in Free and up to 1 year in Premium.',
        },
        {
            title: 'Savings Goals',
            tier: 'Free',
            desc: 'Give avoided spending a destination that matters to you—clearly separating allocated estimates from money you confirmed moving.',
        },
        {
            title: 'Review Your Decisions',
            tier: 'Free',
            desc: 'Look back at skipped buys, categories, and optional places over time without spreadsheets or daily bank-reconciliation guilt.',
        },
        {
            title: 'Log Purchases Honestly',
            tier: 'Free',
            desc: 'Bought the item anyway? Log it without shame and schedule a quick reflection later to learn whether it felt worth it.',
        },
        {
            title: 'Your Whole History',
            tier: 'Premium',
            desc: 'Compare 6-month and all-time patterns across mood, place, and category to see how your habits shift over longer stretches.',
        },
        {
            title: 'Your Weekly Coach Review',
            tier: 'Premium',
            desc: 'Get one focused, ADHD-friendly next step built on your past decisions and check-ins. Try one personalized sample free after 3 decisions.',
        },
    ];

    const container = document.querySelector('.screenshot-container');
    const dots = Array.from(document.querySelectorAll('.nav-dot'));
    const counterEl = document.getElementById('screen-counter');
    const tierEl = document.getElementById('screen-tier');
    const titleEl = document.getElementById('screen-title');
    const descEl = document.getElementById('screen-desc');
    const prevBtn = document.getElementById('screen-prev');
    const nextBtn = document.getElementById('screen-next');

    function syncActiveMetadata() {
        const activeWrapper = container?.querySelector('.screenshot-wrapper.active');
        const screenNum = Number(activeWrapper?.dataset.screen || '1');
        const idx = Math.max(0, Math.min(SCREENS.length - 1, screenNum - 1));
        const current = SCREENS[idx];

        if (counterEl) counterEl.textContent = `Screen ${idx + 1} of ${SCREENS.length}`;
        if (tierEl) {
            tierEl.textContent = current.tier;
            tierEl.classList.toggle('is-premium', current.tier === 'Premium');
        }
        if (titleEl) titleEl.textContent = current.title;
        if (descEl) descEl.textContent = current.desc;
    }

    function selectRelative(delta) {
        if (dots.length === 0) return;
        const currentIdx = Math.max(0, dots.findIndex(dot => dot.classList.contains('active')));
        const nextIdx = (currentIdx + delta + dots.length) % dots.length;
        dots[nextIdx]?.click();
    }

    if (container) {
        const observer = new MutationObserver(syncActiveMetadata);
        observer.observe(container, { subtree: true, attributes: true, attributeFilter: ['class'] });
        syncActiveMetadata();
    }

    prevBtn?.addEventListener('click', () => selectRelative(-1));
    nextBtn?.addEventListener('click', () => selectRelative(1));

    // Close mobile navigation drawer on Escape
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && mobileMenu?.classList.contains('active')) {
            mobileMenu.classList.remove('active');
            mobileMenuToggle?.classList.remove('active');
            mobileMenuToggle?.setAttribute('aria-expanded', 'false');
            mobileMenuToggle?.focus();
        }
    });
})();
