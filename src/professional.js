const videoDialog = document.getElementById('fusion-video')
const videoTrigger = document.querySelector('.video-trigger')

if (videoDialog && videoTrigger && typeof videoDialog.showModal === 'function') {
  const frame = videoDialog.querySelector('.video-frame')
  videoTrigger.hidden = false

  videoTrigger.addEventListener('click', () => {
    const player = document.createElement('iframe')
    player.title = '[[t:Fusion for Abu Dhabi Mobility · Pixonal]]'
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
    { id: '', label: '[[t:All projects]]' },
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
    count.textContent = visible === 1 ? '[[t:1 project]]' : `[[t:${visible} projects]]`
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
