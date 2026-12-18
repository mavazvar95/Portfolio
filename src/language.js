(() => {
  const link = document.querySelector('.other-language');
  const destination = link.getAttribute('href');
  const sections = [...document.querySelectorAll('main section[id], main .opening, footer[id]')];

  function synchronizeLanguageLink() {
    const linkedSection = document.getElementById(location.hash.slice(1));
    const pageSection = sections.filter(section => !section.closest('[hidden], details:not([open])')
      && section.getBoundingClientRect().top <= innerHeight / 3).at(-1);
    const sectionId = pageSection?.id;
    const targetIsVisible = linkedSection && linkedSection.getBoundingClientRect().top < innerHeight
      && linkedSection.getBoundingClientRect().bottom > 0;
    const hash = targetIsVisible ? location.hash : sectionId ? '#' + sectionId : location.hash;
    link.setAttribute('href', destination + hash);
  }

  window.addEventListener('scroll', synchronizeLanguageLink, { passive: true });
  window.addEventListener('hashchange', synchronizeLanguageLink);
  link.addEventListener('click', synchronizeLanguageLink);
  synchronizeLanguageLink();
})();
