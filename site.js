// Small helpers shared by every page.
const $ = (selector) => document.querySelector(selector)
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

/** Makes an element: el('p', 'class name', 'text'). */
function el(tag, className = '', text = '') {
  const node = document.createElement(tag)
  node.className = className
  node.textContent = text
  return node
}

/** Adds a line to a console and keeps the newest line in view. */
function log(target, text, className = '') {
  target.append(el('span', className, text + '\n'))
  target.scrollTop = target.scrollHeight
}

/** Changes a drawing only when it's different, so nothing flickers. */
function put(node, html) {
  if (node.dataset.now === html) return
  node.dataset.now = html
  node.innerHTML = html
}

const mouths = { happy: '<path d="M14 26q8 8 16 0"/>', wait: '<path d="M17 28h10"/>', slow: '<path d="M15 30q7-7 14 0"/>', shock: '<circle cx="22" cy="29" r="4" fill="#182230"/>' }

/** Draws a visitor. The mood is one of the mouths above. */
const face = (color, mood) => `<svg class="face" viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20" fill="${color}"/><g fill="none" stroke="#182230" stroke-width="2.6" stroke-linecap="round"><path d="M15 17v2M29 17v2"/>${mouths[mood]}</g></svg>`

/** The shoe that the shop sells. */
const shoe = (color) => `<svg class="shoe" viewBox="0 0 48 30" aria-hidden="true"><path d="M3 7c5 3 10 2 13-3l13 10c5 3 16 1 16 9H3z" fill="${color}"/><path d="m18 10 4-3m0 7 4-3m0 6 4-3" stroke="#fff" stroke-width="1.8" stroke-linecap="round"/><rect x="2" y="22" width="44" height="5" rx="2.5" fill="#fff" stroke="#536072"/></svg>`

/** Moves a drawing through the scene. A stop is an element or { x, y } on the screen. */
function travel(html, stops, { duration, delay = 0, inside = $('#scene') }) {
  if (document.hidden) return
  const scene = inside.getBoundingClientRect()
  const frames = stops.map((stop) => {
    const r = stop instanceof Element ? stop.getBoundingClientRect() : { left: stop.x, top: stop.y, width: 0, height: 0 }
    return { transform: `translate(${r.left + r.width / 2 - scene.left}px, ${r.top + r.height / 2 - scene.top}px) translate(-50%, -50%)` }
  })
  if (frames.length === 3) frames[1].offset = 0.8 // The last part is always short.
  const node = el('div', 'flyer')
  node.innerHTML = html
  inside.append(node)
  const done = () => node.remove()
  node.animate(frames, { delay, duration, fill: 'both' }).finished.then(done, done)
}

/**
 * A small puzzle that uses the simulation on the page. It fills #challenge.
 * begin() puts the simulation in its starting state, and finish() gives the controls back.
 * check() runs a few times per second and returns { goals: [[text, done, progress]], lost, won }.
 * While it runs, and until the result is closed, the panel is a slim bar that stays in view.
 */
function challenge({ title, text, first, hints, begin, finish = () => {}, check }) {
  const box = $('#challenge')
  const heading = el('h2', '', `Challenge: ${title}`)
  heading.id = 'challengeTitle'
  const about = el('p', 'soft about', text)
  const list = el('ul', 'goals')
  const result = el('p', 'result')
  result.setAttribute('role', 'status')
  const main = el('button', 'main', 'Start the challenge')
  const hint = el('button', '', 'Hint')
  const close = el('button', '', 'Close')
  const actions = el('div', 'actions')
  actions.append(main, hint, close)
  box.append(heading, about, list, result, actions)
  let timer = null
  let used = 0

  /** Shows the panel as "ready", "running", "won" or "lost". */
  function show(state, message = '') {
    box.className = `panel challenge ${state === 'ready' ? '' : `active ${state}`}`
    main.className = state === 'running' ? '' : 'main'
    main.textContent = { ready: 'Start the challenge', running: 'Stop' }[state] || 'Try again'
    hint.hidden = state !== 'running'
    close.hidden = !['won', 'lost'].includes(state)
    result.textContent = message
  }

  function stop() {
    clearInterval(timer)
    timer = null
    finish()
  }

  function leave() {
    list.replaceChildren()
    show('ready')
    box.scrollIntoView({ block: 'nearest' })
  }

  function look() {
    const { goals, lost, won } = check()
    goals.forEach(([goal, done, progress], i) => {
      let item = list.children[i]
      if (!item) {
        item = list.appendChild(el('li'))
        item.append(el('span'))
      }
      const label = `${done ? '✓' : '○'} ${goal}`
      if (item.firstChild.textContent !== label) item.firstChild.textContent = label
      item.className = done ? 'done' : ''
      if (progress === undefined) return
      const bar = item.querySelector('progress') || item.appendChild(el('progress'))
      bar.setAttribute('aria-label', 'Progress')
      bar.value = progress
    })
    if (!lost && !won) return
    stop()
    if (lost) show('lost', `Not this time. ${lost}`)
    else show('won', `You did it! ${won}`)
  }

  main.addEventListener('click', () => {
    if (timer) {
      stop()
      return leave()
    }
    list.replaceChildren()
    used = 0
    hint.disabled = false
    begin()
    show('running', first)
    timer = setInterval(look, 200)
    look()
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    // On a page where the controls stay in view, a marker shows where the simulation starts.
    const top = $('#simulation') || $('.controls')
    top.scrollIntoView({ block: 'start', behavior: calm ? 'auto' : 'smooth' })
  })
  hint.addEventListener('click', () => {
    result.textContent = `Hint: ${hints[used++]}`
    hint.disabled = used === hints.length
  })
  close.addEventListener('click', leave)
  show('ready')
}
