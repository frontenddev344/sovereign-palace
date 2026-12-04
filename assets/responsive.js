(() => {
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
