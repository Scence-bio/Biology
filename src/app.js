// Light and dark, the search, the kinds of slides, the large picture, the test and printing.
;(() => {
  'use strict'
  const root = document.documentElement
  const rtl = root.dir === 'rtl'
  const $ = (selector, from = document) => from.querySelector(selector)
  const $$ = (selector, from = document) => [...from.querySelectorAll(selector)]
  const digits = (n) => (root.lang === 'en' ? String(n) : String(n).replace(/\d/g, (d) => '٠١٢٣٤٥٦٧٨٩'[d]))
  const fill = (text, values) => text.replace(/\{(\w+)\}/g, (_, k) => digits(values[k]))

  /* Light and dark */
  const theme = $('#theme')
  const showTheme = () => {
    const light = root.dataset.theme === 'light'
    const label = light ? theme.dataset.dark : theme.dataset.light
    theme.title = label
    theme.setAttribute('aria-label', label)
    $('meta[name="theme-color"]').content = light ? '#ffffff' : '#0e080a'
  }
  theme.addEventListener('click', () => {
    root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light'
    try {
      localStorage.setItem('bg_theme', root.dataset.theme)
    } catch {
      /* storage unavailable */
    }
    showTheme()
  })
  showTheme()

  // The other language opens at the same slide.
  $$('.langs a').forEach((a) => a.addEventListener('click', () => (a.hash = location.hash)))

  if ($('#search')) search()
  if ($('.slides')) chapter()
  if ($('#visits')) visits()
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    addEventListener('load', () => navigator.serviceWorker.register('/sw.js').catch(() => {}))
  }

  function hit(chapterId, n, title, under, href) {
    const li = document.createElement('li')
    const a = li.appendChild(document.createElement('a'))
    a.href = href
    const img = a.appendChild(document.createElement('img'))
    img.src = `/pictures/${chapterId}/${n}-t.webp?v=${root.dataset.pictures}`
    img.alt = ''
    const text = a.appendChild(document.createElement('span'))
    const b = text.appendChild(document.createElement('b'))
    b.textContent = title
    b.lang = 'en'
    if (under) text.appendChild(document.createElement('small')).textContent = under
    return li
  }

  /* The search on the first page */
  function search() {
    const form = $('#search')
    const input = $('#q')
    const clear = $('.clear', form)
    const count = $('#count')
    const hits = $('#hits')
    const names = JSON.parse($('#names').textContent)
    const known = {}
    let list = null
    let first = ''

    // One form for what is typed: Kurdish and Arabic keyboards write some letters and digits differently,
    // and many write Kurdish without the marks of ێ ۆ ڕ ڵ.
    const plain = (s) =>
      s
        .toLowerCase()
        .replace(/[٠-٩]/g, (d) => '٠١٢٣٤٥٦٧٨٩'.indexOf(d))
        .replace(/[۰-۹]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d))
        .replace(/[يىێ]/g, 'ی')
        .replace(/ك/g, 'ک')
        .replace(/[أإآ]/g, 'ا')
        .replace(/[ةەھ]/g, 'ه')
        .replace(/[ۆؤ]/g, 'و')
        .replace(/ڕ/g, 'ر')
        .replace(/ڵ/g, 'ل')
        .replace(/[\u064B-\u0652\u0640\u200c]/g, '')
        .trim()

    const load = () => {
      list = list || fetch('/search.json').then((r) => r.json())
      return list.catch(() => {
        list = null
        return []
      })
    }

    const run = async () => {
      const typed = plain(input.value)
      clear.hidden = !input.value
      if (typed.length < 2) {
        count.textContent = ''
        hits.textContent = ''
        first = ''
        return
      }
      const all = await load()
      if (plain(input.value) !== typed) return
      const parts = typed.split(/\s+/)
      const found = []
      for (const [id, n, title, words, kinds] of all) {
        const t = title.toLowerCase()
        const key = `${id} ${kinds}`
        const name = (known[key] = known[key] || plain([names[id][1], ...kinds.map((k) => names[id][2][k])].join(' ')))
        let rank = 0
        const every = parts.every((p) => {
          if (t.startsWith(p)) rank += 4
          else if (t.includes(p)) rank += 3
          else if (name.includes(p)) rank += 2
          else if (words.includes(p)) rank += 1
          else return false
          return true
        })
        if (every) found.push([rank, id, n, title])
      }
      found.sort((a, b) => b[0] - a[0])
      count.textContent = found.length ? fill(count.dataset.found, { n: found.length }) : count.dataset.none
      const link = ([, id, n]) => `${form.dataset.base}${id}.html#s${n}`
      first = found.length ? link(found[0]) : ''
      hits.replaceChildren(...found.slice(0, 24).map((f) => hit(f[1], f[2], f[3], names[f[1]][0], link(f))))
    }

    input.addEventListener('focus', load, { once: true })
    input.addEventListener('input', run)
    clear.addEventListener('click', () => {
      input.value = ''
      input.focus()
      run()
    })
    form.addEventListener('submit', (event) => {
      event.preventDefault()
      if (first) location.href = first
    })
    if (input.value) run()
  }

  /* A chapter */
  function chapter() {
    const slides = $$('.slide')
    const rows = $$('.index li')
    const buttons = $$('.kinds button')

    buttons.forEach((button) =>
      button.addEventListener('click', () => {
        const kind = button.dataset.kind
        buttons.forEach((b) => {
          b.classList.toggle('on', b === button)
          b.setAttribute('aria-pressed', b === button)
        })
        for (const item of [...slides, ...rows]) item.hidden = Boolean(kind) && !item.dataset.in.split(' ').includes(kind)
      }),
    )
    // A link to a slide must work whatever kind is chosen.
    const showAsked = () => {
      const asked = /^#s\d+$/.test(location.hash) && $(location.hash)
      if (asked && asked.hidden) {
        buttons[0].click()
        asked.scrollIntoView({ behavior: 'instant' })
      }
    }
    addEventListener('hashchange', showAsked)

    if ('IntersectionObserver' in window) {
      const links = new Map(rows.map((li) => [$('a', li).hash.slice(1), $('a', li)]))
      const seen = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue
            links.forEach((a, id) => a.classList.toggle('on', id === entry.target.id))
            const a = links.get(entry.target.id)
            const box = a.closest('.index')
            if (box.offsetParent) box.scrollTop = a.offsetTop - box.clientHeight / 2
          }
        },
        { rootMargin: '-100px 0px -70% 0px' },
      )
      slides.forEach((s) => seen.observe(s))
    }

    $('#print').addEventListener('click', async () => {
      const waiting = $$('.shot img')
        .filter((img) => !img.complete || img.loading === 'lazy')
        .map((img) => {
          img.loading = 'eager'
          return img.decode ? img.decode().catch(() => {}) : null
        })
      await Promise.race([Promise.all(waiting), new Promise((done) => setTimeout(done, 9000))])
      print()
    })

    const title = (slide) => $('h2', slide).lastChild.textContent
    if (window.HTMLDialogElement) {
      viewer(slides, title)
      quiz(slides, title)
    } else {
      $('#start-quiz').hidden = true
    }
  }

  /* The large picture */
  function viewer(slides, title) {
    const box = $('#viewer')
    const stage = $('.stage', box)
    const img = $('img', stage)
    const zoom = $('.zoom', box)
    let shown = []
    let at = 0
    let near = false

    const place = () => {
      const [w, h] = shown[at].size
      const whole = Math.min(stage.clientWidth / w, stage.clientHeight / h, 3)
      const scale = near ? Math.max(whole * 2.5, 1) : whole
      img.style.width = `${Math.round(w * scale)}px`
      img.style.height = `${Math.round(h * scale)}px`
      stage.classList.toggle('near', near)
      zoom.textContent = near ? zoom.dataset.fit : zoom.dataset.zoom
      if (near) {
        stage.scrollLeft = (stage.scrollWidth - stage.clientWidth) / 2
        stage.scrollTop = (stage.scrollHeight - stage.clientHeight) / 2
      }
    }
    const show = (i) => {
      at = (i + shown.length) % shown.length
      near = false
      const s = shown[at]
      img.src = s.src
      img.alt = s.title
      $('.head p', box).textContent = `${s.n}. ${s.title}`
      place()
      new Image().src = shown[(at + 1) % shown.length].src
    }
    const turn = () => {
      near = !near
      place()
    }

    $$('.shot').forEach((a) =>
      a.addEventListener('click', (event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey) return
        event.preventDefault()
        shown = slides
          .filter((s) => !s.hidden)
          .map((s) => {
            const shot = $('.shot', s)
            return { n: shot.dataset.n, src: shot.href, size: shot.dataset.size.split(' ').map(Number), title: title(s) }
          })
        box.showModal()
        show(shown.findIndex((s) => s.n === a.dataset.n))
      }),
    )
    zoom.addEventListener('click', turn)
    img.addEventListener('click', turn)
    $('.close', box).addEventListener('click', () => box.close())
    $$('[data-step]', box).forEach((b) => b.addEventListener('click', () => show(at + Number(b.dataset.step))))
    box.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowRight') show(at + (rtl ? -1 : 1))
      if (event.key === 'ArrowLeft') show(at + (rtl ? 1 : -1))
    })
    addEventListener('resize', () => box.open && place())

    let from = null
    stage.addEventListener('touchstart', (e) => (from = e.touches.length === 1 && !near ? e.touches[0] : null), { passive: true })
    stage.addEventListener(
      'touchend',
      (e) => {
        if (!from) return
        const x = e.changedTouches[0].clientX - from.clientX
        const y = e.changedTouches[0].clientY - from.clientY
        from = null
        if (Math.abs(x) > 50 && Math.abs(x) > Math.abs(y) * 1.5) show(at + (x < 0 !== rtl ? 1 : -1))
      },
      { passive: true },
    )
  }

  /* The test: ten pictures of the chapter and four names under each, as in the game of pirs.biio.dev */
  function quiz(slides, title) {
    const SIGNS = [
      ['\u25B2', '#fb7185'],
      ['\u25C6', '#7dd3fc'],
      ['\u25CF', '#fbbf24'],
      ['\u25A0', '#6ee7b7'],
    ]
    const SECONDS = 30
    const box = $('#quiz')
    const ask = $('.ask', box)
    const end = $('.end', box)
    const answers = $('.answers', box)
    const verdict = $('.verdict', box)
    const next = $('.next', box)
    const steps = $('.steps', box)
    const timer = $('.timer', box)
    const picture = $('img', ask)
    const all = slides.map((s) => ({ n: $('.shot', s).dataset.n, src: $('.shot', s).href, title: title(s) }))
    let round = []
    let at = 0
    let right = 0
    let missed = []
    let clock = 0
    let until = 0

    const shuffle = (list) => {
      const a = [...list]
      for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1))
        ;[a[i], a[j]] = [a[j], a[i]]
      }
      return a
    }
    // Two slides of the same thing would both be right, so they never stand side by side.
    const common = /^(section|cross|transverse|longitudinal|embryology|stage|tissue|epithelium|connective|algae|green|brown|blood|cells?|human|normal|early|later|showing|disease|family|simple|stratified|squamous|columnar|cartilage|glands?|frog|rana|with|species|colonial)$/
    const core = (s) => (s.toLowerCase().match(/[a-z]{4,}/g) || []).filter((w) => !common.test(w))
    const alike = (a, b) => core(a.title).some((w) => core(b.title).includes(w))

    const stop = () => clearInterval(clock)
    const tick = () => {
      const left = Math.max(0, Math.ceil((until - Date.now()) / 1000))
      timer.style.setProperty('--left', `${(left / SECONDS) * 100}%`)
      timer.classList.toggle('urgent', left <= 5)
      $('span', timer).textContent = digits(left)
      if (!left) answer(null)
    }
    const run = () => {
      stop()
      until = Date.now() + SECONDS * 1000
      clock = setInterval(tick, 250)
      tick()
    }

    const question = () => {
      const now = round[at]
      const others = shuffle(all.filter((s) => s !== now && !alike(s, now))).slice(0, 3)
      $('.step', box).textContent = fill(box.dataset.of, { a: at + 1, b: round.length })
      $('.score', box).textContent = fill(box.dataset.score, { n: right })
      steps.children[at].className = 'now'
      verdict.textContent = ''
      verdict.className = 'verdict'
      next.hidden = true
      answers.replaceChildren(
        ...shuffle([now, ...others]).map((s, i) => {
          const b = document.createElement('button')
          b.type = 'button'
          b.className = 'answer'
          b.style.setProperty('--ans', SIGNS[i][1])
          b.appendChild(document.createElement('i')).textContent = SIGNS[i][0]
          b.appendChild(document.createElement('span')).textContent = s.title
          b.dataset.n = s.n
          b.addEventListener('click', () => answer(b))
          return b
        }),
      )
      // The time begins once the picture can be seen.
      stop()
      timer.style.setProperty('--left', '100%')
      timer.classList.remove('urgent')
      $('span', timer).textContent = digits(SECONDS)
      picture.src = now.src
      const asked = answers.firstChild
      picture
        .decode()
        .catch(() => {})
        .then(() => box.open && asked.isConnected && !asked.disabled && run())
      if (round[at + 1]) new Image().src = round[at + 1].src
    }
    const answer = (chosen) => {
      stop()
      const now = round[at]
      const good = Boolean(chosen) && chosen.dataset.n === now.n
      for (const b of answers.children) {
        b.disabled = true
        b.classList.add(b.dataset.n === now.n ? 'right' : b === chosen ? 'wrong' : 'dim')
      }
      if (good) right++
      else missed.push(now)
      steps.children[at].className = good ? 'right' : 'wrong'
      $('.score', box).textContent = fill(box.dataset.score, { n: right })
      verdict.textContent = good ? box.dataset.right : chosen ? box.dataset.wrong : box.dataset.late
      verdict.classList.add(good ? 'good' : 'bad')
      next.hidden = false
      next.focus()
    }
    const finish = () => {
      ask.hidden = true
      end.hidden = false
      $('.step', box).textContent = ''
      $('.score', box).textContent = ''
      $('h2 b', end).textContent = fill(box.dataset.of, { a: right, b: round.length })
      $('.again', end).hidden = !missed.length
      $('.missed', end).replaceChildren(
        ...missed.map((s) => {
          const li = document.createElement('li')
          const a = li.appendChild(document.createElement('a'))
          a.href = `#s${s.n}`
          a.addEventListener('click', () => box.close())
          const img = a.appendChild(document.createElement('img'))
          img.src = s.src.replace('.webp', '-t.webp')
          img.alt = ''
          a.appendChild(document.createElement('span')).textContent = s.title
          return li
        }),
      )
      $('.repeat', end).focus()
    }
    const start = () => {
      round = shuffle(all).slice(0, 10)
      at = right = 0
      missed = []
      ask.hidden = false
      end.hidden = true
      steps.replaceChildren(...round.map(() => document.createElement('li')))
      if (!box.open) box.showModal()
      box.scrollTop = 0
      question()
    }

    $('#start-quiz').addEventListener('click', start)
    $('.repeat', box).addEventListener('click', start)
    $('.close', box).addEventListener('click', () => box.close())
    box.addEventListener('close', stop)
    box.addEventListener('keydown', (event) => {
      const i = Math.max('1234'.indexOf(event.key), '١٢٣٤'.indexOf(event.key))
      const b = event.key.length === 1 && i >= 0 && !ask.hidden && answers.children[i]
      if (b && !b.disabled) answer(b)
    })
    next.addEventListener('click', () => (++at < round.length ? question() : finish()))
  }

  // How often the site was opened, from the counter it has always had. The counter keeps an answer for four
  // hours. A first day that changes every hour, always long before the site existed, brings a new one.
  function visits() {
    const first = new Date(Date.UTC(2000, 0, 1 + (Math.floor(Date.now() / 36e5) % 5000))).toISOString().slice(0, 10)
    fetch(`https://biology.goatcounter.com/counter/TOTAL.json?start=${first}`)
      .then((r) => r.json())
      .then(({ count }) => {
        const n = String(count).replace(/\D/g, '')
        if (!n) return
        $('#visits b').textContent = digits(n.replace(/\B(?=(\d{3})+$)/g, root.lang === 'en' ? ',' : '٬'))
        $('#visits').hidden = false
      })
      .catch(() => {})
  }
})()
