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
 * check() runs a few times per second and returns { goals: [[text, done]], lost, won }.
 */
function challenge({ title, text, hints, begin, finish = () => {}, check }) {
  const box = $('#challenge')
  const heading = el('h2', '', `Challenge: ${title}`)
  heading.id = 'challengeTitle'
  const about = el('p', 'soft about', text)
  const list = el('ul', 'goals')
  const result = el('p', 'result')
  result.setAttribute('role', 'status')
  const main = el('button', 'main', 'Start the challenge')
  const hint = el('button', '', 'Hint')
  const actions = el('div', 'actions')
  actions.append(main, hint)
  box.append(heading, about, list, result, actions)
  let timer = null
  let used = 0

  function say(message, className = '') {
    result.textContent = message
    result.className = 'result ' + className
  }

  function stop() {
    clearInterval(timer)
    timer = null
    box.classList.remove('active')
    main.className = 'main'
    main.textContent = 'Try again'
    hint.hidden = true
    finish()
  }

  function look() {
    const { goals, lost, won } = check()
    goals.forEach(([goal, done], i) => {
      const item = list.children[i] || list.appendChild(el('li'))
      const label = `${done ? '✓' : '○'} ${goal}`
      if (item.textContent !== label) item.textContent = label
      item.className = done ? 'done' : ''
    })
    if (!lost && !won) return
    stop()
    say(lost ? `Not this time. ${lost}` : `You did it! ${won}`, lost ? 'lost' : 'won')
  }

  main.addEventListener('click', () => {
    if (timer) {
      stop()
      return say('Stopped.')
    }
    list.replaceChildren()
    used = 0
    say('')
    begin()
    box.classList.add('active')
    main.className = ''
    main.textContent = 'Stop'
    hint.hidden = hint.disabled = false
    timer = setInterval(look, 200)
    look()
    $('.controls').scrollIntoView({ block: 'start' })
  })
  hint.addEventListener('click', () => {
    say(`Hint: ${hints[used++]}`)
    hint.disabled = used === hints.length
  })
  hint.hidden = true
}
