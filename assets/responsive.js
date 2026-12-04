(() => {
  document.querySelectorAll('main .mt-10').forEach((tabContainer) => {
    const buttons = Array.from(tabContainer.querySelectorAll('button'));
    if (!buttons.length) return;

    tabContainer.setAttribute('role', 'tablist');

    const cardContainer = tabContainer.nextElementSibling;
    if (!cardContainer) return;

    const cards = Array.from(cardContainer.querySelectorAll('article'));

    const roomNames = {
      Rooms: 'Sovereign King Room',
      Suites: 'Palace Executive Suite',
      Penthouse: 'Crown Penthouse Residence'
    };

    cards.forEach((card, index) => {
      card.setAttribute('role', 'tabpanel');
      card.id = `tab-panel-${index + 1}`;
    });

    buttons.forEach((button, index) => {
      const filter = button.textContent.trim();
      button.setAttribute('role', 'tab');
      button.setAttribute('aria-selected', index === 0 ? 'true' : 'false');
      button.setAttribute('aria-controls', cards[index]?.id || `tab-panel-${index + 1}`);
      button.setAttribute('tabindex', index === 0 ? '0' : '-1');

      button.addEventListener('click', () => {
        buttons.forEach((item, itemIndex) => {
          const active = item === button;
          item.setAttribute('aria-selected', active ? 'true' : 'false');
          item.setAttribute('tabindex', active ? '0' : '-1');
          item.className = active
            ? 'rounded-full px-5 py-2 text-xs tracking-[0.16em] uppercase transition-colors bg-primary text-primary-foreground'
            : 'rounded-full px-5 py-2 text-xs tracking-[0.16em] uppercase transition-colors border border-border text-muted-foreground hover:border-primary hover:text-foreground';
        });

        cards.forEach((card) => {
          const title = card.querySelector('h2')?.textContent.trim();
          const category = card.querySelector('.eyebrow-label')?.textContent.trim();
          const visible = filter === 'All'
            || category === filter
            || title === roomNames[filter];

          card.hidden = !visible;
          card.style.display = visible ? '' : 'none';
        });
      });

      button.addEventListener('keydown', (event) => {
        if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
        event.preventDefault();

        let nextIndex = index;
        if (event.key === 'ArrowLeft') nextIndex = (index - 1 + buttons.length) % buttons.length;
        if (event.key === 'ArrowRight') nextIndex = (index + 1) % buttons.length;
        if (event.key === 'Home') nextIndex = 0;
        if (event.key === 'End') nextIndex = buttons.length - 1;
        buttons[nextIndex].focus();
        buttons[nextIndex].click();
      });
    });
  });

  document.querySelectorAll('[data-faq-item]').forEach((item) => {
    const button = item.querySelector('button');
    const answer = item.querySelector('[data-faq-answer]');
    const icon = button?.querySelector('svg');
    if (!button || !answer) return;

    const open = button.getAttribute('aria-expanded') === 'true';
    answer.hidden = !open;

    button.addEventListener('click', () => {
      const isOpen = button.getAttribute('aria-expanded') === 'true';
      button.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      answer.hidden = isOpen;
      icon?.classList.toggle('rotate-180', !isOpen);
    });
  });

  const menuButton = document.querySelector('header button[aria-label="Open menu"]');
  const navigation = document.querySelector('header nav[aria-label="Primary"]');

  if (!menuButton || !navigation) return;

  const closeMenu = () => {
    navigation.classList.remove('mobile-open');
    navigation.classList.add('hidden');
    menuButton.setAttribute('aria-expanded', 'false');
  };

  menuButton.setAttribute('aria-controls', 'primary-navigation');
  menuButton.setAttribute('aria-expanded', 'false');
  navigation.id = 'primary-navigation';

  menuButton.addEventListener('click', () => {
    const open = navigation.classList.toggle('mobile-open');
    navigation.classList.toggle('hidden', !open);
    menuButton.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  navigation.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      navigation.classList.remove('mobile-open');
      menuButton.setAttribute('aria-expanded', 'false');
    }
  });
})();
