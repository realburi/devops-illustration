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
