import Lenis from 'lenis';
import { initCloneLaptop } from './laptop-webgl';

declare global {
  interface Window {
    slLenis?: Lenis;
  }
}

export function initOffpilotRuntime(): () => void {
  const cleanups: Array<() => void> = [];
  const root = document.documentElement;
  const $ = <T extends Element = HTMLElement>(s: string, p: ParentNode | null = document): T | null =>
    (p?.querySelector(s) as T | null) ?? null;
  const $$ = <T extends Element = HTMLElement>(s: string, p: ParentNode | null = document): T[] =>
    p ? [...(p.querySelectorAll(s) as NodeListOf<T>)] : [];

  const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const ease = (v: number) => {
    const p = clamp(v);
    return p * p * (3 - 2 * p);
  };

  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const mobile = matchMedia('(max-width:700px)');
  const header = $('.site-header');
  const updates: Array<() => void> = [];
  let pending = false;
  let rafPaintId = 0;

  function paint() {
    pending = false;
    rafPaintId = 0;
    updates.forEach((fn) => fn());
  }
  function schedule() {
    if (!pending) {
      pending = true;
      rafPaintId = requestAnimationFrame(paint);
    }
  }
  cleanups.push(() => {
    if (rafPaintId) cancelAnimationFrame(rafPaintId);
  });

  const watch = (fn: () => void) => updates.push(fn);

  function inView(el: Element | null, callback: (visible: boolean) => void, threshold = 0, once = false) {
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          callback(e.isIntersecting);
          if (once && e.isIntersecting) io.disconnect();
        }),
      { threshold }
    );
    io.observe(el);
    cleanups.push(() => io.disconnect());
  }

  root.classList.add('js');

  const setVw = () => root.style.setProperty('--tc-vw', `${root.clientWidth / 100}px`);
  setVw();
  const vwObserver = new ResizeObserver(setVw);
  vwObserver.observe(root);
  cleanups.push(() => vwObserver.disconnect());

  // Theme toggle
  const themeButton = $('#theme-toggle');
  function setTheme(theme: string) {
    root.dataset.theme = theme;
    const light = theme === 'light';
    themeButton?.setAttribute('aria-checked', String(light));
    if (themeButton) {
      themeButton.title = `Switch to ${light ? 'dark' : 'light'} mode`;
    }
    $<HTMLMetaElement>('meta[name="theme-color"]')?.setAttribute('content', light ? '#ffffff' : '#0b0c0e');
    try {
      localStorage.setItem('offpilot-theme', theme);
    } catch {}
    schedule();
  }

  let theme = matchMedia('(prefers-color-scheme:light)').matches ? 'light' : 'dark';
  try {
    const saved = localStorage.getItem('offpilot-theme');
    if (saved === 'light' || saved === 'dark') theme = saved;
  } catch {}
  setTheme(theme);

  const onThemeClick = () => setTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
  themeButton?.addEventListener('click', onThemeClick);
  cleanups.push(() => themeButton?.removeEventListener('click', onThemeClick));

  const updateHeaderScroll = () => header?.classList.toggle('site-header--scrolled', scrollY > 18);
  updateHeaderScroll();
  window.addEventListener('scroll', updateHeaderScroll, { passive: true });
  cleanups.push(() => window.removeEventListener('scroll', updateHeaderScroll));

  // Hero & mobile scene wrapping
  const hero = $('.hero');
  const story = $('.hero-story');
  const title = $('.hero-title-art');
  const icons = $$('.distraction', hero);
  const vectors: [number, number][] = [
    [-1, -0.55],
    [1, -0.4],
    [-1, 0.25],
    [1, 0.6],
    [-0.7, 0.8],
    [0.8, 0.75],
  ];
  const main = $('#main');
  const wrappers: HTMLElement[] = [];
  const sections = $$(':scope > .product-reveal, :scope > .video-section', main);

  function unwrapMobile() {
    if (wrappers.length) {
      wrappers.splice(0).forEach((wrapper) => {
        const section = wrapper.firstElementChild;
        if (section) {
          section.classList.remove('mobile-scene-content');
          wrapper.before(section);
        }
        wrapper.remove();
      });
      main?.classList.remove('mobile-scenes-active');
    }
  }

  function layoutMobile() {
    const active = mobile.matches && !reduced.matches;
    if (active && !wrappers.length) {
      sections.forEach((section, i) => {
        const wrapper = document.createElement('div');
        wrapper.className = 'mobile-scene';
        wrapper.style.zIndex = String(i + 1);
        section.before(wrapper);
        wrapper.append(section);
        section.classList.add('mobile-scene-content');
        wrappers.push(wrapper);
      });
      main?.classList.add('mobile-scenes-active');
    } else if (!active && wrappers.length) {
      unwrapMobile();
    }
    if (hero && title) {
      hero.style.setProperty(
        '--mobile-icons-top',
        `${Math.max(8, title.getBoundingClientRect().top - hero.getBoundingClientRect().top - 20)}px`
      );
      hero.style.setProperty('--mobile-icons-span', `${title.offsetHeight}px`);
    }
    schedule();
  }

  layoutMobile();
  mobile.addEventListener('change', layoutMobile);
  reduced.addEventListener('change', layoutMobile);
  cleanups.push(() => {
    mobile.removeEventListener('change', layoutMobile);
    reduced.removeEventListener('change', layoutMobile);
    unwrapMobile();
  });

  if (title) {
    const titleObs = new ResizeObserver(layoutMobile);
    titleObs.observe(title);
    cleanups.push(() => titleObs.disconnect());
  }

  watch(() => {
    if (!story || !hero) return;
    const p = clamp(-story.getBoundingClientRect().top / Math.max(1, Math.min(hero.offsetHeight, innerHeight) * (mobile.matches ? 0.22 : 0.65)));
    icons.forEach((icon, i) => {
      const t = clamp((p - i * 0.025) / (0.9 - i * 0.025));
      const q = t * t;
      const [x, y] = vectors[i % vectors.length];
      icon.style.transform = reduced.matches
        ? 'none'
        : `translate(${x * q * innerWidth * 0.3}px,${y * q * innerHeight * 0.35}px) rotate(${x * q * 7}deg) scale(${1 - q * (i % 2 ? 0.08 : 0.16)})`;
      icon.style.opacity = String(1 - t);
      icon.style.filter = reduced.matches ? 'none' : `blur(${Math.sin(t * Math.PI) * 5}px)`;
    });
  });

  // Phone fan
  const fan = $('.product-phone-stage');
  const phone = $('.product-phone', fan);
  watch(() => {
    if (!phone || !fan) return;
    const p = reduced.matches ? 1 : ease((innerHeight * 0.92 - fan.getBoundingClientRect().top) / (innerHeight * 0.65));
    phone.style.transform = `translateX(-50%) translateY(${(1 - p) * 24}px) rotate(${(1 - p) * -8}deg) scale(${0.94 + 0.06 * p})`;
    phone.style.opacity = '1';
    const k = (phone.getBoundingClientRect().width || 460) / 460;
    $$('.product-phone-side', fan).forEach((el, i) => {
      const sign = i ? 1 : -1;
      el.style.transform = `translateX(calc(-50% + ${sign * (120 + 125 * p) * k}px)) translateY(${(38 + (1 - p) * 65) * k}px) rotate(${sign * (4 + 7 * p)}deg) scale(.9)`;
      el.style.opacity = String(Math.min(1, p * 3));
    });
  });

  $$('.reveal').forEach((el) => {
    el.classList.toggle('visible', reduced.matches);
    if (!reduced.matches) inView(el, (yes) => { if (yes) el.classList.add('visible'); }, 0.12, true);
  });

  const apps = $('.apps-inside');
  if (apps) {
    apps.classList.toggle('is-drawn', reduced.matches);
    apps.classList.toggle('crayon-ready', !reduced.matches);
    if (!reduced.matches) inView(apps, (yes) => { if (yes) apps.classList.add('is-drawn'); }, 0.35, true);
  }

  const growth = $('.video-growth');
  const shell = $('.video-shell', growth);
  watch(() => {
    if (!growth || !shell) return;
    const from = innerHeight * 0.9;
    const to = (header?.getBoundingClientRect().bottom || 0) + 24;
    const p = reduced.matches ? 1 : ease((from - growth.getBoundingClientRect().top) / Math.max(1, from - to));
    shell.style.setProperty('--video-scale', String(0.78 + 0.22 * p));
  });

  // Removes deck
  const runway = $('.removes-runway');
  const stage = $('.removes-stage');
  const inner = $('.removes-inner');
  const cards = $$('.removes-card');
  const deckLead = $('.removes-lead');
  const word = $('.removes-word');
  const brand = $('.removes-brand');
  const more = $('.removes-more');
  const lastCopy: [string, string, string] = [deckLead?.textContent || 'Plus', word?.textContent || 'many more', 'more'];
  const beats: [string, string, string][] = [
    ['blocks', 'Reels', 'instagram'],
    ['blocks', 'Shorts', 'youtube'],
    ['blocks', 'Spotlight', 'snapchat'],
    lastCopy,
  ];
  let beat = -1;

  watch(() => {
    if (!runway || !stage || !cards.length) return;
    const p = reduced.matches ? 1 : clamp(-runway.getBoundingClientRect().top / Math.max(1, runway.offsetHeight - stage.clientHeight));
    const pos = clamp((p - 0.05) / (1 - 0.05 - (mobile.matches ? 0.22 : 0.14))) * (cards.length - 1);
    const out = mobile.matches ? ease((p - 0.86) / 0.14) : 0;
    if (inner) {
      inner.style.transform = `translateY(${-out * 9}vh) scale(${1 - out * 0.06})`;
      inner.style.opacity = String(1 - out);
    }
    const radius = Math.max(stage.clientWidth * 0.55, 420);
    cards.forEach((card, i) => {
      const d = clamp(pos - i, -1.4, 1.4);
      const a = (-d * Math.PI) / 5;
      const amount = Math.abs(d);
      card.style.transform = `translate(${(radius * Math.sin(a)).toFixed(2)}px,${(radius * (1 - Math.cos(a))).toFixed(2)}px) rotate(${((a * 180) / Math.PI).toFixed(3)}deg) scale(${(1 - amount * 0.12).toFixed(4)})`;
      card.style.opacity = String(Math.max(0, 1 - amount * 1.45));
      card.style.zIndex = String(10 - Math.round(amount * 10));
      card.style.visibility = amount * 1.45 >= 1 ? 'hidden' : 'visible';
    });
    const active = Math.round(pos);
    if (active !== beat) {
      beat = active;
      const b = beats[Math.min(active, beats.length - 1)];
      if (deckLead) deckLead.textContent = b[0];
      if (word) {
        word.textContent = b[1];
        word.dataset.app = b[2];
      }
      if (brand) brand.style.display = active === cards.length - 1 ? 'none' : '';
      more?.classList.toggle('is-live', active === cards.length - 1);
    }
  });

  // Reading section
  const reading = $('.reading-section');
  const readingStage = $('.reading-stage');
  const sentence = $('#reading-sentence');
  const words = $$('.reading-word');
  const phrase = $('.reading-phrase');
  const readingFill = $('.reading-progress span');
  watch(() => {
    if (header) {
      root.style.setProperty('--header-clearance', `${Math.ceil(header.getBoundingClientRect().bottom + 20)}px`);
    }
    if (!reading || !readingStage || !sentence || !words.length) return;
    const gap = mobile.matches && !reduced.matches
      ? Math.max(0, readingStage.offsetHeight - sentence.offsetTop - sentence.offsetHeight - 24)
      : 0;
    if (gap) reading.style.setProperty('--reading-pull-gap', `${gap}px`);
    else reading.style.removeProperty('--reading-pull-gap');
    const inset = parseFloat(getComputedStyle(readingStage).top) || 0;
    const p = reduced.matches
      ? 1
      : clamp((inset - reading.getBoundingClientRect().top) / Math.max(1, reading.offsetHeight - readingStage.offsetHeight - gap));
    const total = Number(words[words.length - 1].dataset.end);
    words.forEach((el) =>
      el.style.setProperty(
        '--fill',
        `${clamp((p * total - Number(el.dataset.start)) / (Number(el.dataset.end) - Number(el.dataset.start))) * 100}%`
      )
    );
    const key = $('.reading-word', phrase);
    if (key && phrase) {
      phrase.style.setProperty(
        '--underline',
        String(clamp((p * total - Number(key.dataset.start)) / (Number(key.dataset.end) - Number(key.dataset.start))))
      );
    }
    if (readingFill) readingFill.style.transform = `scaleX(${p})`;
  });

  // Demo zoom + video
  const video = $<HTMLVideoElement>('.demo-video');
  const demo = $('.demo-zoom');
  const demoFrame = $('.demo-zoom-frame');
  let takeover = 0;
  const progress = $('.demo-progress');
  const progressFill = progress?.firstElementChild as HTMLElement | null;

  if (video) {
    video.controls = reduced.matches;
    inView(
      video,
      (yes) => {
        if (reduced.matches) {
          video.pause();
          video.controls = true;
        } else if (yes) {
          video.play().catch(() => {
            video.controls = true;
          });
        } else {
          video.pause();
        }
      },
      0.25
    );
    const onTimeUpdate = () => {
      if (video.duration && progressFill) {
        progressFill.style.transform = `scaleX(${video.currentTime / video.duration})`;
      }
    };
    const onReducedVideo = () => {
      video.controls = reduced.matches;
      if (reduced.matches) video.pause();
    };
    video.addEventListener('timeupdate', onTimeUpdate);
    reduced.addEventListener('change', onReducedVideo);
    cleanups.push(() => {
      video.removeEventListener('timeupdate', onTimeUpdate);
      reduced.removeEventListener('change', onReducedVideo);
    });
  }

  watch(() => {
    if (!demo || !demoFrame) return;
    const frameStage = demoFrame.parentElement;
    if (!frameStage) return;
    const w = demoFrame.offsetWidth;
    const h = demoFrame.offsetHeight;
    if (!w || !h) return;
    const vw = frameStage.clientWidth || innerWidth;
    const vh = frameStage.clientHeight || innerHeight;
    const target = 1.25 * (vw / vh < w / h ? Math.max(vw / w, vh / h) : Math.min(vw / w, vh / h));
    const p = reduced.matches ? 0 : clamp(-demo.getBoundingClientRect().top / Math.max(1, demo.offsetHeight - vh));
    takeover = ease(p / 0.34) - ease((p - 0.66) / 0.34);
    const zoom = 1 + (target - 1) * takeover;
    demoFrame.style.transform = `scale(${zoom.toFixed(4)})`;
    demoFrame.style.borderRadius = `${((26 * (1 - takeover)) / zoom).toFixed(2)}px`;
    if (progress) {
      progress.style.opacity = String(takeover);
      progress.style.visibility = takeover > 0.02 ? 'visible' : 'hidden';
    }
    if (header && header.dataset.menuOpen !== 'true') {
      if (takeover < 0.002) {
        ['opacity', 'pointer-events', 'visibility'].forEach((prop) => header.style.removeProperty(prop));
      } else {
        header.style.opacity = String(1 - takeover);
        header.style.pointerEvents = takeover > 0.5 ? 'none' : '';
        header.style.visibility = takeover > 0.985 ? 'hidden' : '';
      }
    }
  });

  const probe = document.createElement('canvas');
  probe.width = 2;
  probe.height = 16;
  const ctx = probe.getContext('2d', { willReadFrequently: true });
  let edge = [240, 237, 233];
  function backdrop() {
    const parent = demoFrame?.parentElement;
    if (!parent) return;
    if (takeover <= 0.002) {
      parent.style.removeProperty('background-color');
      return;
    }
    if (video && video.readyState >= 2 && video.videoWidth && ctx) {
      try {
        ctx.drawImage(video, 0, 0, 1, video.videoHeight, 0, 0, 1, 16);
        ctx.drawImage(video, video.videoWidth - 1, 0, 1, video.videoHeight, 1, 0, 1, 16);
        const data = ctx.getImageData(0, 0, 2, 16).data;
        edge = [0, 1, 2].map((c) => {
          let sum = 0;
          for (let i = c; i < data.length; i += 4) sum += data[i];
          return Math.round(sum / 32);
        });
      } catch {}
    }
    parent.style.backgroundColor = `rgba(${edge.join(',')},${takeover.toFixed(3)})`;
  }

  // Finale globe
  const globe = $('.finale-globe');
  watch(() => {
    const image = $('img', globe);
    if (image && globe) {
      const p = ease((innerHeight - globe.getBoundingClientRect().top) / (innerHeight * 0.65));
      image.style.transform = reduced.matches ? 'none' : `rotate(${-10 + 18 * p}deg)`;
    }
  });

  // Marquee rails & research strip
  function railMotion(
    rail: HTMLElement | null,
    belt: HTMLElement | null,
    list: HTMLElement | null,
    speed: number,
    direction: number,
    decay: number
  ) {
    if (!rail || !belt || !list) return null;
    belt.style.animation = 'none';
    Object.assign(rail.style, { touchAction: 'pan-y', cursor: 'grab', userSelect: 'none' });
    $$<HTMLImageElement>('img', rail).forEach((img) => {
      img.draggable = false;
      (img.style as CSSStyleDeclaration & { webkitUserDrag?: string }).webkitUserDrag = 'none';
      img.style.pointerEvents = 'none';
    });
    const research = rail.classList.contains('rs-rail');
    const rsCards = $$('.rs-card', belt);
    let visible = false;
    let dragging = false;
    let x = 0;
    let velocity = 0;
    let offset = 0;
    let moved = 0;
    let width = 0;
    let vw = 0;
    let radius = 2600;
    let centers: number[] = [];

    const measure = () => {
      width = list.scrollWidth;
      if (research) {
        vw = rail.clientWidth || innerWidth;
        radius = Math.max(vw * 3.4, 2600);
        centers = rsCards.map((card) => card.offsetLeft + card.offsetWidth / 2);
        rail.style.paddingBottom = `${(radius * (1 - Math.cos(vw / 2 / radius)) + 12).toFixed(0)}px`;
      }
    };
    measure();
    const listObs = new ResizeObserver(measure);
    listObs.observe(list);
    inView(rail, (yes) => {
      visible = yes;
    });

    const onResize = () => measure();
    const onDragStart = (e: Event) => e.preventDefault();
    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      x = e.clientX;
      velocity = 0;
      moved = 0;
      rail.style.cursor = 'grabbing';
      try {
        rail.setPointerCapture(e.pointerId);
      } catch {}
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!dragging) return;
      const dx = e.clientX - x;
      x = e.clientX;
      offset += dx;
      velocity = dx;
      moved += Math.abs(dx);
    };
    const release = () => {
      dragging = false;
      rail.style.cursor = 'grab';
    };
    const onRailClick = (e: MouseEvent) => {
      if (moved > 6) e.preventDefault();
    };

    addEventListener('resize', onResize);
    rail.addEventListener('dragstart', onDragStart);
    rail.addEventListener('pointerdown', onPointerDown);
    rail.addEventListener('pointermove', onPointerMove);
    rail.addEventListener('pointerup', release);
    rail.addEventListener('pointercancel', release);
    if (research) rail.addEventListener('click', onRailClick, true);

    cleanups.push(() => {
      listObs.disconnect();
      removeEventListener('resize', onResize);
      rail.removeEventListener('dragstart', onDragStart);
      rail.removeEventListener('pointerdown', onPointerDown);
      rail.removeEventListener('pointermove', onPointerMove);
      rail.removeEventListener('pointerup', release);
      rail.removeEventListener('pointercancel', release);
      if (research) rail.removeEventListener('click', onRailClick, true);
    });

    return (dt: number) => {
      if (!visible) return;
      if (!dragging) {
        velocity *= decay;
        offset += velocity + (reduced.matches ? 0 : direction * speed * dt);
      }
      if (width) {
        let p = offset % width;
        if (p > 0) p -= width;
        belt.style.transform = `translateX(${p.toFixed(2)}px)`;
        if (research) {
          rsCards.forEach((card, i) => {
            const cx = centers[i] + p - vw / 2;
            if (Math.abs(cx) > vw * 0.75) {
              card.style.visibility = 'hidden';
              return;
            }
            const a = cx / radius;
            card.style.visibility = 'visible';
            card.style.transform = `translateY(${(radius * (1 - Math.cos(a))).toFixed(2)}px) rotate(${((a * 180) / Math.PI).toFixed(3)}deg)`;
          });
        }
      }
    };
  }

  const rails: Array<(dt: number) => void> = [];
  $$('.logo-lane').forEach((lane, i) => {
    const fn = railMotion(lane, $('.logo-belt', lane), $('.professional-logos', lane), 40, i % 2 ? 1 : -1, 0.93);
    if (fn) rails.push(fn);
  });
  const rsRail = $('.rs-rail');
  const researchFn = railMotion(rsRail, $('.rs-belt', rsRail), $('.rs-list', rsRail), 26, -1, 0.93);
  if (researchFn) rails.push(researchFn);

  const professionals = $('.professionals');
  if (professionals && !reduced.matches) {
    professionals.classList.add('is-paused');
    inView(
      professionals,
      (yes) => {
        if (yes) professionals.classList.remove('is-paused');
      },
      0.25,
      true
    );
  }

  // Local preview film playback (avoids broken third-party embeds)
  const film = $('#video-frame');
  const filmVideo = $<HTMLVideoElement>('.film-local-video', film);
  const sound = $('#sound-toggle');
  let playing = false;
  let muted = true;

  function playFilm(value: boolean) {
    playing = value;
    film?.setAttribute('aria-pressed', String(value));
    film?.setAttribute('aria-label', `${value ? 'Pause' : 'Play'} OffPilot preview film`);
    if (filmVideo) {
      filmVideo.style.opacity = value ? '1' : '0';
      if (value && !reduced.matches) {
        filmVideo.play().catch(() => {});
      } else {
        filmVideo.pause();
      }
    }
  }

  const onShellEnter = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') playFilm(true);
  };
  const onShellLeave = (e: PointerEvent) => {
    if (e.pointerType === 'mouse') playFilm(false);
  };
  const onShellFocusOut = (e: FocusEvent) => {
    if (shell && !shell.contains(e.relatedTarget as Node | null)) playFilm(false);
  };
  shell?.addEventListener('pointerenter', onShellEnter);
  shell?.addEventListener('pointerleave', onShellLeave);
  shell?.addEventListener('focusout', onShellFocusOut);
  cleanups.push(() => {
    shell?.removeEventListener('pointerenter', onShellEnter);
    shell?.removeEventListener('pointerleave', onShellLeave);
    shell?.removeEventListener('focusout', onShellFocusOut);
  });

  const onFilmClick = () => {
    playFilm(!playing);
  };
  const onFilmKeyDown = (e: KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault();
      playFilm(!playing);
    }
  };
  film?.addEventListener('click', onFilmClick);
  film?.addEventListener('keydown', onFilmKeyDown);
  cleanups.push(() => {
    film?.removeEventListener('click', onFilmClick);
    film?.removeEventListener('keydown', onFilmKeyDown);
  });

  const onSoundClick = () => {
    muted = !muted;
    if (filmVideo) {
      filmVideo.muted = muted;
      filmVideo.volume = muted ? 0 : 1;
    }
    if (sound) {
      sound.textContent = muted ? 'Sound off' : 'Sound on';
      sound.setAttribute('aria-pressed', String(!muted));
    }
    playFilm(true);
  };
  sound?.addEventListener('click', onSoundClick);
  cleanups.push(() => sound?.removeEventListener('click', onSoundClick));

  inView(
    film,
    (yes) => {
      playFilm(yes && !reduced.matches);
    },
    0.35
  );

  const onVisibilityChange = () => {
    if (document.hidden) playFilm(false);
  };
  document.addEventListener('visibilitychange', onVisibilityChange);
  cleanups.push(() => document.removeEventListener('visibilitychange', onVisibilityChange));

  const filmSection = $('#film');
  function filmOffset() {
    if (filmSection && header) {
      filmSection.style.scrollMarginTop = `${Math.ceil(header.getBoundingClientRect().bottom + 20)}px`;
    }
  }
  if (header) {
    const headerObs = new ResizeObserver(() => {
      filmOffset();
      schedule();
    });
    headerObs.observe(header);
    cleanups.push(() => headerObs.disconnect());
  }
  filmOffset();

  const onFilmLinkClick = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest<HTMLAnchorElement>('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const url = new URL(a.href, location.href);
    if (url.origin === location.origin && url.pathname === location.pathname && url.hash === '#film' && filmSection) {
      e.preventDefault();
      history.pushState(null, '', '#film');
      scrollTo({
        top: Math.max(0, scrollY + filmSection.getBoundingClientRect().top - (header?.getBoundingClientRect().bottom || 0) - 20),
        behavior: reduced.matches ? 'instant' : 'smooth',
      });
    }
  };
  document.addEventListener('click', onFilmLinkClick);
  cleanups.push(() => document.removeEventListener('click', onFilmLinkClick));

  // WebGL 3D Laptop
  const cleanupLaptop = initCloneLaptop({ watch, schedule, clamp, ease, reduced, mobile, $, $$ });
  cleanups.push(cleanupLaptop);

  // Lenis smooth scroll
  let lenis: Lenis | null = null;
  if (!reduced.matches) {
    lenis = new Lenis({ smoothWheel: true, lerp: 0.1, syncTouch: false, autoRaf: true });
    window.slLenis = lenis;
  }
  cleanups.push(() => {
    lenis?.destroy();
    if (window.slLenis === lenis) delete window.slLenis;
  });

  // Animation loop
  let last = performance.now();
  let frameId = 0;
  function frame(now: number) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    rails.forEach((fn) => fn(dt));
    backdrop();
    frameId = requestAnimationFrame(frame);
  }
  frameId = requestAnimationFrame(frame);
  cleanups.push(() => cancelAnimationFrame(frameId));

  let width = innerWidth;
  const onScroll = () => schedule();
  const onResize = () => {
    if (width !== innerWidth) {
      width = innerWidth;
      layoutMobile();
    }
    filmOffset();
    schedule();
  };
  const onLoad = () => {
    layoutMobile();
    filmOffset();
    schedule();
  };
  addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onResize);
  addEventListener('load', onLoad);
  reduced.addEventListener('change', schedule);
  cleanups.push(() => {
    removeEventListener('scroll', onScroll);
    removeEventListener('resize', onResize);
    removeEventListener('load', onLoad);
    reduced.removeEventListener('change', schedule);
  });

  let alive = true;
  document.fonts.ready.then(() => {
    if (!alive) return;
    layoutMobile();
    schedule();
  });
  cleanups.push(() => {
    alive = false;
  });

  paint();
  root.dataset.cloneReady = 'true';
  requestAnimationFrame(() => root.classList.remove('tc-boot'));

  return () => {
    cleanups.forEach((fn) => fn());
  };
}
