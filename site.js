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
