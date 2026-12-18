const videoDialog = document.getElementById('fusion-video')
const videoTrigger = document.querySelector('.video-trigger')

if (videoDialog && videoTrigger && typeof videoDialog.showModal === 'function') {
  const frame = videoDialog.querySelector('.video-frame')
  videoTrigger.hidden = false

  videoTrigger.addEventListener('click', () => {
    const player = document.createElement('iframe')
    player.title = 'Fusion for Abu Dhabi Mobility · Pixonal'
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
