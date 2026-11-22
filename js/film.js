/* The film: every frame is a pure function of scroll position, so the
   reader's scroll wheel is the projector. Scrolling back rewinds it. */
(function () {
  var film = document.getElementById("film");
  var scenes = [].slice.call(document.querySelectorAll(".scene"));
  var count = document.getElementById("count");
  var shelf = [].slice.call(document.querySelectorAll("#shelf span"));
  var book = document.getElementById("book");
  var leaves = [].slice.call(book.querySelectorAll(".leaf"));
  var chapters = [].slice.call(document.querySelectorAll("#chapters li"));
  var typed = document.getElementById("typed");
  var noteSrc = document.getElementById("noteSrc");
  var desk = document.getElementById("desk");
  var ink = document.querySelector(".ink");
  var frame = document.getElementById("frame");
  var bar = document.getElementById("progress");
  var hint = document.querySelector(".hint");
  var nav = document.getElementById("nav");
  var QUOTE = "״תפילין צריכין גוף נקי״";
  // scroll window in which each leaf turns: the cover, then one page per chapter
  var TURNS = [[.42, .47], [.52, .57], [.61, .66], [.72, .77]];
  var TYPE = [.665, .705];
  var inkLen = ink.getTotalLength();
  ink.style.strokeDasharray = inkLen;

  var clamp = function (v) { return v < 0 ? 0 : v > 1 ? 1 : v; };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var span = function (p, a, b) { return clamp((p - a) / (b - a)); };

  var current = 0, target = 0, ticking = false;

  function progress() {
    var r = film.getBoundingClientRect();
    return clamp(-r.top / (film.offsetHeight - innerHeight));
  }

  function render(p) {
    scenes.forEach(function (s) {
      var a = +s.dataset.from, b = +s.dataset.to, t = span(p, a, b);
      var fadeIn = a === 0 ? 1 : clamp(t / .2), fadeOut = b > 1 ? 1 : clamp((1 - t) / .2);
      var o = Math.min(fadeIn, fadeOut);
      s.style.opacity = o;
      s.style.visibility = o > 0 ? "visible" : "hidden";
      if (!s.contains(book)) s.style.transform = "scale(" + (1.06 - .06 * ease(t)) + ")";
    });

    ink.style.strokeDashoffset = inkLen * (1 - ease(span(p, 0, .07)));

    count.textContent = Math.max(1, Math.round(613 * ease(span(p, .23, .3))));
    shelf.forEach(function (el, i) {
      var t = ease(span(p, .29 + i * .008, .31 + i * .008));
      el.style.opacity = t; el.style.transform = "translateY(" + 20 * (1 - t) + "px)";
    });

    // the book: a closed cover slides to centre, then each leaf swings over the spine
    var opened = ease(span(p, TURNS[0][0], TURNS[0][1]));
    book.style.translate = (-25 * (1 - opened)) + "% 0";
    leaves.forEach(function (leaf, i) {
      var t = ease(span(p, TURNS[i][0], TURNS[i][1]));
      leaf.style.transform = "rotateY(" + (-180 * t) + "deg)";
      leaf.style.zIndex = t > .5 ? 10 + i : 10 - i;
      if (chapters[i]) {
        chapters[i].classList.toggle("seen", t > .5);
        chapters[i].classList.toggle("on", t > .5 && (i === leaves.length - 1 || span(p, TURNS[i + 1][0], TURNS[i + 1][1]) <= .5));
      }
    });

    typed.textContent = QUOTE.slice(0, Math.round(QUOTE.length * span(p, TYPE[0], TYPE[1])));
    noteSrc.style.opacity = span(p, TYPE[1], TYPE[1] + .01);

    var z = ease(span(p, .8, .95));
    desk.style.transform = "perspective(1600px) translateY(" + 18 * (1 - z) + "vh) rotateX(" + 24 * (1 - z) + "deg) scale(" + (.55 + .45 * z) + ")";

    frame.textContent = "Reel I · " + String(Math.round(p * 2400)).padStart(4, "0");
    bar.style.width = p * 100 + "%";
    hint.style.opacity = p > .02 ? 0 : 1;
  }

  // light inertia so wheel steps glide like film through a gate
  function loop() {
    current += (target - current) * .14;
    if (Math.abs(target - current) < .0004) current = target;
    render(current);
    if (current !== target) requestAnimationFrame(loop); else ticking = false;
  }
  function onScroll() {
    target = progress();
    nav.classList.toggle("solid", scrollY > film.offsetHeight - innerHeight);
    if (!ticking) { ticking = true; requestAnimationFrame(loop); }
  }
  addEventListener("scroll", onScroll, { passive: true });
  addEventListener("resize", onScroll);
  current = target = progress(); render(current);

  // a chapter title scrolls the film to just after its page has turned
  chapters.forEach(function (li, i) {
    li.addEventListener("click", function () {
      var top = film.offsetTop + (TURNS[i][1] + .015) * (film.offsetHeight - innerHeight);
      scrollTo({ top: top, behavior: "smooth" });
    });
  });

  // the book tilts slightly toward the pointer
  if (matchMedia("(hover: hover)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
    addEventListener("pointermove", function (e) {
      var x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5;
      book.style.transform = "rotateX(" + (-y * 6) + "deg) rotateY(" + (x * 8) + "deg)";
    });
  }

  // gentle reveals below the film
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { threshold: .15 });
  document.querySelectorAll("main section > *").forEach(function (el) { el.classList.add("reveal"); io.observe(el); });

  // interior tabs
  var room = document.getElementById("room");
  var tabs = document.querySelectorAll(".rooms button");
  tabs.forEach(function (b) {
    b.addEventListener("click", function () {
      tabs.forEach(function (x) { x.setAttribute("aria-selected", "false"); });
      b.setAttribute("aria-selected", "true");
      room.src = b.dataset.src;
    });
  });

  document.getElementById("year").textContent = new Date().getFullYear();
})();
