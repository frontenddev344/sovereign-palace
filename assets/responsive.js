(() => {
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
