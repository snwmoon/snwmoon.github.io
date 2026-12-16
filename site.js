const role = document.querySelector('.role')
if (role) {
  const words = JSON.parse(role.dataset.roles)
  const button = role.querySelector('button')
  const label = role.querySelector('span')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  let timer, fade, index = 0
  function play(on) {
    clearInterval(timer)
    clearTimeout(fade)
    label.style.opacity = 1
    button.hidden = words.length < 2
    button.textContent = on ? 'Ⅱ' : '▶'
    button.setAttribute('aria-label', (on ? 'Pause' : 'Play') + ' rotating introduction')
    if (on && !button.hidden) timer = setInterval(() => {
      label.style.opacity = 0
      fade = setTimeout(() => {
        index = (index + 1) % words.length
        label.textContent = words[index]
        label.style.opacity = 1
      }, 130)
    }, 1900)
  }
  play(!motion.matches)
  motion.onchange = () => play(!motion.matches)
  button.onclick = () => play(button.textContent === '▶')
}

const dialog = document.querySelector('dialog')
if (dialog) {
  const photos = Array.from(document.querySelectorAll('.photos button'))
  const [prev,close,next] = dialog.querySelectorAll('button')
  const article = dialog.querySelector('article')
  let current, start
  function show(i) {
    current = (i + photos.length) % photos.length
    const card = photos[current]
    const source = card.querySelector('img,canvas')
    const image = source.cloneNode()
    if (source.tagName === 'CANVAS') image.getContext('2d').drawImage(source,0,0)
    image.loading = 'eager'
    article.replaceChildren(image)
    const caption = card.querySelector('.cap')
    if (caption) article.append(caption.cloneNode(true))
    if (!dialog.open) dialog.showModal()
  }
  photos.forEach((photo,i) => photo.onclick = () => show(i))
  prev.onclick = () => show(current-1)
  next.onclick = () => show(current+1)
  close.onclick = () => dialog.close()
  dialog.onkeydown = e => {
    if (e.key === 'ArrowLeft') prev.click()
    if (e.key === 'ArrowRight') next.click()
  }
  article.ontouchstart = e => start = e.touches[0].clientX
  article.ontouchend = e => {
    const dx = e.changedTouches[0].clientX - start
    if (Math.abs(dx)>50) show(current + (dx<0?1:-1))
  }
}
