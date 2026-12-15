/* The Bottom Line - one full-screen reader for every issue.
 *
 * There used to be a featured issue with its own inline book, which meant the
 * page could only ever show one edition and the archive below it was a list of
 * downloads. Now any card in the archive opens this reader, and the reader is
 * told which issue to load through data attributes on the card. Adding an
 * edition is a card plus its page images - no code change.
 */
function initNewsletterReader() {
  'use strict';

  var reader = document.getElementById('reader');
  var bookEl = document.getElementById('reader-book');
  var stage = document.getElementById('reader-stage');
  var titleEl = document.getElementById('reader-title');
  var countEl = document.getElementById('reader-count');
  var pdfEl = document.getElementById('reader-pdf');
  if (!reader || !bookEl || typeof window.St === 'undefined') return;

  var flip = null;
  var opener = null;
  var current = null;
  var resizeTimer = 0;

  /* A page is A4, so its width is fixed by its height. Fit the spread to
   * whichever of the two runs out first - on a phone that is the width, on a
   * desktop the height. Below 820px the book shows one page at a time, which
   * is what usePortrait gives us. */
  var RATIO = 2482 / 3511;

  function dims() {
    var vw = window.innerWidth;
    var vh = window.innerHeight;
    var single = vw < 820;
    var chrome = single ? 132 : 118;
    var h = vh - chrome;
    var maxW = vw - (single ? 24 : 72);
    var w = h * RATIO;
    var spread = single ? w : w * 2;
    if (spread > maxW) {
      w = single ? maxW : maxW / 2;
      h = w / RATIO;
    }
    return { w: Math.floor(w), h: Math.floor(h), single: single };
  }

  function label(index) {
    if (!current) return '';
    var total = current.pages;
    if (index <= 0) return 'Cover';
    if (index >= total - 1) return 'Page ' + total + ' of ' + total;
    /* Narrow screens show one page at a time, so there is no spread to name. */
    if (current.single) return 'Page ' + (index + 1) + ' of ' + total;
    /* The flip index is the left-hand page of the spread. */
    var left = index + 1;
    var right = Math.min(left + 1, total);
    return left === right
      ? 'Page ' + left + ' of ' + total
      : 'Pages ' + left + '–' + right + ' of ' + total;
  }

  /* A closed book is one leaf wide, but the library always draws the full
   * spread, so the cover arrives in the right half with an empty leaf beside
   * it. Slide the whole book over while it is shut - the same at the end, for
   * the back cover - so it sits centred, and let the slide share the flip's
   * timing so the book appears to open rather than jump. */
  function frame(index, single) {
    var closed = !single && index <= 0;
    var ended = !single && current && index >= current.pages - 1;
    reader.classList.toggle('is-cover', closed);
    reader.classList.toggle('is-back', ended);
  }

  function build() {
    var d = dims();
    current.single = d.single;
    var markup = '';
    for (var i = 1; i <= current.pages; i += 1) {
      markup += '<div class="reader__page"><img src="assets/newsletter/pages/' +
        current.slug + '/page-' + (i < 10 ? '0' + i : i) +
        '.webp" alt="Page ' + i + '" draggable="false"></div>';
    }
    bookEl.innerHTML = markup;

    flip = new window.St.PageFlip(bookEl, {
      width: d.w,
      height: d.h,
      size: 'fixed',
      showCover: true,
      usePortrait: d.single,
      mobileScrollSupport: false,
      maxShadowOpacity: 0.5,
      flippingTime: 700,
      drawShadow: true
    });

    flip.on('flip', function (e) {
      countEl.textContent = label(e.data);
      frame(e.data, d.single);
    });
    /* While a page is actually turning the book must be whole, or the clip
     * that tidies the shut book would cut the turning leaf in half. */
    flip.on('changeState', function (e) {
      if (e.data !== 'read') {
        reader.classList.remove('is-cover', 'is-back');
      } else if (flip) {
        frame(flip.getCurrentPageIndex(), d.single);
      }
    });
    /* Pages are real <img> elements, not drawings on a canvas. The canvas mode
     * sizes its buffer in CSS pixels and ignores the screen's pixel ratio, so
     * on any scaled display - and most are - a 2482px page was being drawn at
     * 459px and stretched back up. That was the blur. */
    flip.loadFromHTML(bookEl.querySelectorAll('.reader__page'));
    countEl.textContent = label(0);
    frame(0, d.single);
  }

  function destroy() {
    if (flip) { try { flip.destroy(); } catch (e) { /* already gone */ } }
    flip = null;
    bookEl.innerHTML = '';
  }

  function open(card) {
    current = {
      slug: card.getAttribute('data-issue'),
      pages: parseInt(card.getAttribute('data-pages'), 10) || 0,
      title: card.getAttribute('data-issue-title') || 'The Bottom Line',
      pdf: card.getAttribute('data-issue-pdf') || ''
    };
    if (!current.pages) return;

    opener = card;
    titleEl.textContent = current.title;
    if (current.pdf) {
      pdfEl.href = current.pdf;
      pdfEl.hidden = false;
    } else {
      pdfEl.hidden = true;
    }

    reader.hidden = false;
    document.body.classList.add('reader-open');
    /* Build after the overlay is laid out, or the measurements are of a
     * hidden element and every page comes out zero-sized. */
    window.requestAnimationFrame(function () {
      destroy();
      build();
      reader.classList.add('is-open');
      reader.focus();
    });
  }

  function close() {
    reader.classList.remove('is-open');
    document.body.classList.remove('reader-open');
    window.setTimeout(function () {
      reader.hidden = true;
      destroy();
      if (opener && opener.focus) opener.focus();
      opener = null;
      current = null;
    }, 220);
  }

  document.addEventListener('click', function (e) {
    var card = e.target.closest ? e.target.closest('[data-issue]') : null;
    if (card) { e.preventDefault(); open(card); return; }
    if (e.target.closest && e.target.closest('[data-reader-close]')) { close(); return; }
    if (e.target.closest && e.target.closest('[data-reader-prev]')) {
      if (flip) flip.flipPrev();
      return;
    }
    if (e.target.closest && e.target.closest('[data-reader-next]')) {
      if (flip) flip.flipNext();
      return;
    }
    /* Clicking the dark surround closes, the book itself does not. */
    if (e.target === reader || e.target === stage) close();
  });

  document.addEventListener('keydown', function (e) {
    if (reader.hidden) return;
    if (e.key === 'Escape') { close(); return; }
    if (!flip) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); flip.flipNext(); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); flip.flipPrev(); }
  });

  /* The book is built at a fixed pixel size, so a resize or a phone turning
   * sideways needs it rebuilt - kept on the same page. */
  window.addEventListener('resize', function () {
    if (reader.hidden || !flip) return;
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      var at = flip.getCurrentPageIndex();
      destroy();
      build();
      if (at > 0) window.setTimeout(function () { if (flip) flip.turnToPage(at); }, 60);
    }, 250);
  });
}

/* The reader's markup sits after this script in the page, so looking the
 * elements up straight away finds nothing. Wait for the document instead of
 * depending on where the tag happens to be. */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initNewsletterReader);
} else {
  initNewsletterReader();
}
