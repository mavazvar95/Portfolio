const videoDialog = document.getElementById('fusion-video')
const videoTrigger = document.querySelector('.video-trigger')

if (videoDialog && videoTrigger && typeof videoDialog.showModal === 'function') {
  const frame = videoDialog.querySelector('.video-frame')
  videoTrigger.hidden = false

  videoTrigger.addEventListener('click', () => {
    const player = document.createElement('iframe')
    player.title = 'Fusion para Abu Dhabi Mobility · Pixonal'
    player.src = 'https://player.vimeo.com/video/1024637892?dnt=1'
    player.allow = 'fullscreen; picture-in-picture'
    player.allowFullscreen = true
    frame.replaceChildren(player)
    videoDialog.showModal()
  })

  videoDialog.addEventListener('close', () => {
    frame.replaceChildren()
    videoTrigger.focus()
  })
}

function enableProjectFilters() {
  const catalogue = document.getElementById('projects')
  const navigation = catalogue.querySelector('.categories')
  const groups = [...catalogue.querySelectorAll('.group')]
  const count = document.getElementById('project-count')
  const categories = [
    { id: '', label: 'Todos los proyectos' },
    ...[...navigation.querySelectorAll('a')].map(link => ({
      id: link.hash.slice(1),
      label: link.textContent,
    })),
  ]
  const buttons = categories.map(({ id, label }) => {
    const button = document.createElement('button')
    button.type = 'button'
    button.textContent = label
    button.addEventListener('click', () => {
      if (button.getAttribute('aria-pressed') === 'true') return
      const url = new URL(location.href)
      url.hash = id
      history.pushState(null, '', url)
      applyFilter(id)
    })
    return button
  })

  function applyFilter(filter) {
    let visible = 0
    for (const group of groups) {
      group.hidden = Boolean(filter && group.id !== filter)
      if (!group.hidden) visible += group.querySelectorAll('article.project').length
    }
    categories.forEach(({ id }, index) => {
      buttons[index].setAttribute('aria-pressed', String(id === filter))
    })
    count.textContent = visible === 1 ? '1 proyecto' : `${visible} proyectos`
  }

  function applyUrlFilter() {
    const target = document.getElementById(location.hash.slice(1))
    applyFilter(target?.closest('.group')?.id ?? '')
  }

  navigation.replaceChildren(...buttons)
  count.hidden = false
  applyUrlFilter()
  window.addEventListener('popstate', applyUrlFilter)
  window.addEventListener('hashchange', () => {
    const target = document.getElementById(location.hash.slice(1))
    const wasHidden = target?.closest('.group')?.hidden
    applyUrlFilter()
    if (wasHidden) target.scrollIntoView()
  })
}

enableProjectFilters()

;(() => {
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
