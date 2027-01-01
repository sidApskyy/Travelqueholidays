// Used when WebGL is unavailable: same surface as Stage, but the films play as a
// plain full-screen <video> that cross-fades between scenes.
export class FallbackStage {
  constructor(canvas, sources, first = 0) {
    canvas.remove();
    document.documentElement.classList.add('no-gl');
    this.sources = sources;
    this.vw = window.innerWidth;
    this.vh = window.innerHeight;
    this.card = {};
    this.fx = { kick: 0 };
    this.reel = { alpha: 0, pos: 0 };
    this.videos = [];
    this.target = -1;
    this.layers = [0, 1].map(() => {
      const v = document.createElement('video');
      v.className = 'fallback-film';
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('aria-hidden', 'true');
      document.body.prepend(v);
      return v;
    });
    this.front = 0;
    this.setVideo(first);
    window.addEventListener('resize', () => {
      this.vw = window.innerWidth;
      this.vh = window.innerHeight;
    });
  }

  setVideo(i) {
    if (i === this.target || !this.sources[i]) return;
    this.target = i;
    const back = this.layers[1 - this.front];
    back.poster = this.sources[i].replace(/\/videos\/(m\/)?/, '/posters/').replace('.mp4', '.jpg');
    back.src = this.sources[i];
    back.play().catch(() => {});
    back.classList.add('is-on');
    this.layers[this.front].classList.remove('is-on');
    this.front = 1 - this.front;
  }

  load(onProgress) {
    onProgress(1);
    return Promise.resolve();
  }

  ensure() {}
  syncPlayback() { this.layers[this.front].play().catch(() => {}); }
  update() {}
}
