// Shared by the pages where you build something from blocks.
const count = (n, word) => `${n} ${word}${n === 1 ? '' : 's'}`

/** Remembers in this browser which orders are solved. */
function solvedOrders(name) {
  const read = () => {
    try {
      const saved = JSON.parse(localStorage.getItem(name))
      return Array.isArray(saved) ? saved : []
    } catch {
      return [] // Storage can be blocked or damaged. The page works without it.
    }
  }
  const add = (id) => {
    try {
      localStorage.setItem(name, JSON.stringify([...new Set([...read(), id])]))
    } catch {
      // Not saved, but the result is still on the screen.
    }
  }
  return { read, add }
}

/**
 * Lets you drag a block with a mouse. On a touch screen you tap a block and then a place, so scrolling keeps working.
 * start() runs when the drag begins, find(under, y) turns the element under the mouse into a target,
 * and drop(target) gets that target, or null when the block was dropped nowhere.
 */
let dropped = false
function draggable(button, { start, find, drop }) {
  button.addEventListener('pointerdown', (event) => {
    if (event.pointerType !== 'mouse' || event.button !== 0 || button.disabled) return
    const from = { x: event.clientX, y: event.clientY }
    let ghost = null
    let target = null

    function move(e) {
      if (!ghost) {
        if (Math.hypot(e.clientX - from.x, e.clientY - from.y) < 6) return
        ghost = button.cloneNode(true)
        ghost.removeAttribute('data-block')
        ghost.classList.add('ghost')
        ghost.style.width = `${button.offsetWidth}px`
        document.body.append(ghost)
        start()
      }
      ghost.style.left = `${e.clientX}px`
      ghost.style.top = `${e.clientY}px`
      target?.classList.remove('over')
      const under = document.elementFromPoint(e.clientX, e.clientY)
      target = under && find(under, e.clientY)
      target?.classList.add('over')
    }

    function end(e) {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', end)
      window.removeEventListener('pointercancel', end)
      if (!ghost) return // Just a click.
      ghost.remove()
      target?.classList.remove('over')
      dropped = true
      setTimeout(() => { dropped = false })
      drop(e.type === 'pointerup' ? target : null)
    }

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', end)
    window.addEventListener('pointercancel', end)
  })
}
// The click that follows a drag must not pick the block again.
window.addEventListener('click', (event) => { if (dropped) event.stopPropagation() }, true)
