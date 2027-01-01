import * as THREE from 'three';
import gsap from 'gsap';
import { REEL } from './films.js';
import { bgVert, bgFrag, cardVert, cardFrag, snowVert, snowFrag, reelFrag, postFrag } from './shaders.js';

const FOV = 35;

export class Stage {
  constructor(canvas, sources, first = 0) {
    this.canvas = canvas;
    this.first = first;
    this.vw = canvas.clientWidth || window.innerWidth;
    this.vh = canvas.clientHeight || window.innerHeight;
    this.isMobile = this.vw < 820;

    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, this.isMobile ? 1.5 : 1.75));
    this.renderer.setSize(this.vw, this.vh, false);
    this.renderer.setClearColor(0x07090c, 1);
    this.renderer.autoClear = false;

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(FOV, this.vw / this.vh, 1, 20000);

    this.snowScene = new THREE.Scene();
    this.snowCamera = new THREE.PerspectiveCamera(60, this.vw / this.vh, 0.1, 100);
    this.snowCamera.position.z = 6;

    // card state driven by GSAP (pixels, radians)
    this.card = { x: 0, y: 0, w: this.vw * 0.25, h: this.vh * 0.4, rx: 0, ry: 0, rz: 0, radius: 18, dim: 0, alpha: 0, zoom: 1, bgDim: 0.45, snow: 0.8 };
    this.fx = { kick: 0 };
    this.mouse = new THREE.Vector2();
    this.mouseTarget = new THREE.Vector2();
    this.vel = 0;
    this.velTarget = 0;

    this.initVideos(sources);
    this.initBackground();
    this.initCard();
    this.initSnow();
    this.initReel();
    this.initPost();
    this.resize();

    window.addEventListener('resize', () => this.resize());
    window.addEventListener('pointermove', (e) => {
      this.mouseTarget.set((e.clientX / this.vw) * 2 - 1, -((e.clientY / this.vh) * 2 - 1));
    });
  }

  initVideos(sources) {
    // Each film is a poster texture until its video is needed; the video only downloads
    // on demand and takes over once it has decoded a real frame (no black textures).
    this.sources = sources;
    this.videos = sources.map(() => {
      const v = document.createElement('video');
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.preload = 'none';
      v.setAttribute('muted', '');
      v.setAttribute('playsinline', '');
      v.setAttribute('webkit-playsinline', '');
      v.ready = false;
      return v;
    });
    const loader = new THREE.TextureLoader();
    this.posterJobs = [];
    this.posters = sources.map((src) => {
      const t = new THREE.Texture();
      this.posterJobs.push(new Promise((res) => {
        loader.load('/posters/' + src.slice(src.lastIndexOf('/') + 1).replace(/\.mp4$/, '.jpg'), (img) => {
          t.image = img.image;
          t.needsUpdate = true;
          res();
        }, undefined, res);
      }));
      t.minFilter = THREE.LinearFilter;
      t.generateMipmaps = false;
      return t;
    });
    this.vtex = this.videos.map((v) => {
      const t = new THREE.VideoTexture(v);
      t.minFilter = THREE.LinearFilter;
      t.magFilter = THREE.LinearFilter;
      t.generateMipmaps = false;
      return t;
    });
    this.res = this.videos.map(() => new THREE.Vector2(9, 16));
    this.videos.forEach((v, i) => {
      v.addEventListener('loadedmetadata', () => {
        this.res[i].set(v.videoWidth, v.videoHeight);
      });
    });
    this.reelKeep = new Set();

    this.current = this.first;
    this.target = this.first;
    this.shared = {
      uTexA: { value: this.posters[this.first] },
      uTexB: { value: this.posters[this.first] },
      uResA: { value: this.res[this.first] },
      uResB: { value: this.res[this.first] },
      uProgress: { value: 0 },
      uMode: { value: 0 },
      uTime: { value: 0 },
    };
  }

  tex(i) {
    return this.videos[i].ready ? this.vtex[i] : this.posters[i];
  }

  ensure(i) {
    const v = this.videos[i];
    if (!v || v.dataset.src) return v;
    v.dataset.src = '1';
    v.preload = 'auto';
    v.src = this.sources[i];
    const mark = () => { v.ready = true; };
    if ('requestVideoFrameCallback' in v) v.requestVideoFrameCallback(mark);
    else v.addEventListener('playing', () => setTimeout(mark, 80), { once: true });
    v.load();
    return v;
  }

  load(onProgress) {
    // the preloader waits for the posters (tiny) and the opening film only
    const n = this.posterJobs.length;
    let done = 0;
    let filmReady = false;
    const tick = () => onProgress(Math.min(1, (done + (filmReady ? n : 0)) / (n * 2)));
    this.posterJobs.forEach((p) => p.then(() => { done++; tick(); }));
    const v = this.ensure(this.first);
    const film = new Promise((res) => {
      if (v.readyState >= 3) return res();
      v.addEventListener('canplay', res, { once: true });
      v.addEventListener('error', res, { once: true });
    }).then(() => { filmReady = true; tick(); });
    // never hold the visitor hostage to a slow network
    const cap = new Promise((r) => setTimeout(r, 6000));
    return Promise.race([Promise.all([...this.posterJobs, film]), cap]);
  }

  play(i) {
    const v = this.ensure(i);
    if (v && v.paused) v.play().catch(() => {});
  }

  syncPlayback() {
    this.videos.forEach((v, i) => {
      const keep = i === this.current || i === this.target || this.reelKeep.has(i);
      if (keep) this.play(i);
      else if (!v.paused) v.pause();
    });
  }

  setVideo(i) {
    if (i === this.target || i == null || !this.videos[i]) return;
    const s = this.shared;
    if (this.transition) {
      this.transition.kill();
      // land the in-flight transition so we never pop
      if (s.uProgress.value > 0.5) this.current = this.target;
    }
    this.target = i;
    this.play(i);
    if (this.postMat) gsap.fromTo(this.postMat.uniforms.uLeak, { value: 1.1 }, { value: 0.32, duration: 2.4, ease: 'power2.out' });
    s.uProgress.value = 0;
    this.mode = ((this.mode ?? -1) + 1) % 3;
    s.uMode.value = this.mode;
    this.transition = gsap.to(s.uProgress, {
      value: 1,
      duration: 1.6,
      ease: 'power2.inOut',
      onComplete: () => {
        this.current = i;
        s.uProgress.value = 0;
        this.transition = null;
        this.syncPlayback();
      },
    });
    this.syncPlayback();
  }

  initBackground() {
    this.bgMat = new THREE.ShaderMaterial({
      vertexShader: bgVert,
      fragmentShader: bgFrag,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        ...this.shared,
        uScreen: { value: new THREE.Vector2(this.vw, this.vh) },
        uDim: { value: 0.45 },
        uBlur: { value: 1 },
        uMouse: { value: this.mouse },
      },
    });
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.bgMat);
    bg.frustumCulled = false;
    bg.renderOrder = -1;
    this.scene.add(bg);
  }

  initCard() {
    this.cardMat = new THREE.ShaderMaterial({
      vertexShader: cardVert,
      fragmentShader: cardFrag,
      transparent: true,
      depthTest: false,
      uniforms: {
        ...this.shared,
        uSize: { value: new THREE.Vector2(1, 1) },
        uRadius: { value: 18 },
        uDim: { value: 0 },
        uAlpha: { value: 0 },
        uVel: { value: 0 },
        uCurve: { value: 0 },
        uShift: { value: 0 },
        uZoom: { value: 1 },
      },
    });
    this.cardMesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1, 48, 48), this.cardMat);
    this.cardMesh.renderOrder = 1;
    this.scene.add(this.cardMesh);
  }

  initSnow() {
    const count = this.isMobile ? 700 : 1600;
    const pos = new Float32Array(count * 3);
    const rand = new Float32Array(count);
    const size = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() * 2 - 1) * 11;
      pos[i * 3 + 1] = (Math.random() * 2 - 1) * 9;
      pos[i * 3 + 2] = Math.random() * 9 - 6;
      rand[i] = Math.random();
      size[i] = 1.2 + Math.random() * 3.4;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 1));
    geo.setAttribute('aSize', new THREE.BufferAttribute(size, 1));
    this.snowMat = new THREE.ShaderMaterial({
      vertexShader: snowVert,
      fragmentShader: snowFrag,
      transparent: true,
      depthWrite: false,
      uniforms: {
        uTime: this.shared.uTime,
        uPixelRatio: { value: this.renderer.getPixelRatio() },
        uMouse: { value: this.mouse },
        uVel: { value: 0 },
        uOpacity: { value: 0.8 },
      },
    });
    const pts = new THREE.Points(geo, this.snowMat);
    pts.frustumCulled = false;
    this.snowScene.add(pts);
  }

  initReel() {
    // a curved strip of the reel films (REEL in films.js), rolled by scroll
    this.reel = { alpha: 0, pos: 0 };
    this.reelGroup = new THREE.Group();
    this.reelItems = REEL.map((i) => {
      const mat = new THREE.ShaderMaterial({
        vertexShader: cardVert,
        fragmentShader: reelFrag,
        transparent: true,
        depthTest: false,
        uniforms: {
          uTex: { value: this.posters[i] },
          uRes: { value: this.res[i] },
          uSize: { value: new THREE.Vector2(1, 1) },
          uRadius: { value: 16 },
          uAlpha: { value: 0 },
          uFocus: { value: 0 },
          uVel: { value: 0 },
          uCurve: { value: 0 },
          uTime: this.shared.uTime,
        },
      });
      const mesh = new THREE.Mesh(this.cardMesh.geometry, mat);
      mesh.renderOrder = 2;
      mesh.visible = false;
      this.reelGroup.add(mesh);
      return mesh;
    });
    this.scene.add(this.reelGroup);
  }

  initPost() {
    // final lens pass: bloom, chromatic fringe, speed streaks, grade, light leaks
    this.rt = new THREE.WebGLRenderTarget(2, 2, { samples: this.isMobile ? 0 : 4 });
    this.postMat = new THREE.ShaderMaterial({
      vertexShader: bgVert,
      fragmentShader: postFrag,
      depthTest: false,
      depthWrite: false,
      uniforms: {
        tScene: { value: this.rt.texture },
        uTime: this.shared.uTime,
        uVel: { value: 0 },
        uLeak: { value: 0.32 },
        uAspect: { value: 1 },
        uTint: { value: new THREE.Vector3(1, 1, 1) },
        uSat: { value: 1 },
        uLeakCol: { value: new THREE.Vector3(1, 0.52, 0.18) },
        uNight: { value: 0 },
      },
    });
    const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.postMat);
    quad.frustumCulled = false;
    this.postScene = new THREE.Scene();
    this.postScene.add(quad);
  }

  // grade keyframes for one day in Kashmir, keyed by page progress 0..1
  setDaylight(t) {
    const K = Stage.DAY;
    let i = 0;
    while (i < K.length - 2 && t > K[i + 1].at) i++;
    const a = K[i];
    const b = K[i + 1];
    const k = THREE.MathUtils.smoothstep(t, a.at, b.at);
    const u = this.postMat.uniforms;
    u.uTint.value.set(...a.tint.map((v, j) => v + (b.tint[j] - v) * k));
    u.uLeakCol.value.set(...a.leak.map((v, j) => v + (b.leak[j] - v) * k));
    u.uSat.value = a.sat + (b.sat - a.sat) * k;
    u.uNight.value = a.night + (b.night - a.night) * k;
  }

  updateReel(time) {
    const R = this.reel;
    const on = R.alpha > 0.004;
    this.reelGroup.visible = on;
    // keep the focused film and its neighbours alive so the strip never shows frozen frames
    const f = on ? Math.round(R.pos) : -9;
    if (f !== this.reelFocus) {
      this.reelFocus = f;
      this.reelKeep = new Set(on ? [f - 1, f, f + 1].filter((j) => j >= 0 && j < REEL.length).map((j) => REEL[j]) : []);
      this.syncPlayback();
    }
    if (!on) return;
    const h = this.vh * (this.isMobile ? 0.46 : 0.54);
    const w = h * 0.5625;
    const rad = Math.max(this.vw * 0.85, 900);
    const step = (w * 1.24) / rad;
    this.reelItems.forEach((m, i) => {
      const off = i - R.pos;
      const a = off * step;
      const fo = THREE.MathUtils.smoothstep(1 - Math.abs(off), 0, 1);
      const u = m.material.uniforms;
      m.visible = Math.abs(a) < 1.35;
      m.position.set(Math.sin(a) * rad, Math.sin(time * 0.7 + i * 1.3) * 5, Math.cos(a) * rad - rad + fo * 70);
      m.rotation.set(0, a, 0);
      m.scale.set(w, h, 1);
      u.uSize.value.set(w, h);
      u.uTex.value = this.tex(REEL[i]);
      u.uRes.value = this.res[REEL[i]];
      u.uAlpha.value = R.alpha;
      u.uFocus.value = fo;
      u.uVel.value = this.vel * -0.5;
    });
    this.reelGroup.position.y = -this.vh * 0.035 + (1 - R.alpha) * -this.vh * 0.12;
    this.reelGroup.rotation.set(-this.mouse.y * 0.05, this.mouse.x * 0.07, -0.035);
  }

  resize() {
    // the canvas is sized in large-viewport units, so mobile address bars never resize it
    const w = this.canvas.clientWidth || window.innerWidth;
    const h = this.canvas.clientHeight || window.innerHeight;
    if (this.sized && w === this.vw && h === this.vh) return;
    this.sized = true;
    this.vw = w;
    this.vh = h;
    this.isMobile = this.vw < 820;
    this.renderer.setSize(this.vw, this.vh, false);
    this.camera.aspect = this.vw / this.vh;
    this.camera.position.z = this.vh / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    this.camera.updateProjectionMatrix();
    this.snowCamera.aspect = this.vw / this.vh;
    this.snowCamera.updateProjectionMatrix();
    this.bgMat.uniforms.uScreen.value.set(this.vw, this.vh);
    const pr = this.renderer.getPixelRatio();
    this.rt.setSize(Math.round(this.vw * pr), Math.round(this.vh * pr));
    this.postMat.uniforms.uAspect.value = this.vw / this.vh;
  }

  update(time, velocity = 0) {
    const c = this.card;
    const u = this.cardMat.uniforms;
    const s = this.shared;
    s.uTime.value = time;
    s.uTexA.value = this.tex(this.current);
    s.uTexB.value = this.tex(this.target);
    s.uResA.value = this.res[this.current];
    s.uResB.value = this.res[this.target];

    this.mouse.lerp(this.mouseTarget, 0.06);
    this.velTarget = THREE.MathUtils.clamp(velocity, -34, 34);
    this.vel += (this.velTarget - this.vel) * 0.075;

    const k = this.fx.kick;
    const m = this.cardMesh;
    m.position.set(c.x, c.y, -k * 260);
    m.scale.set(c.w, c.h, 1);
    m.rotation.set(c.rx - this.mouse.y * 0.09 + this.vel * 0.0016, c.ry + this.mouse.x * 0.14, c.rz + k * 0.06);

    u.uSize.value.set(c.w, c.h);
    u.uRadius.value = c.radius;
    u.uDim.value = c.dim;
    u.uAlpha.value = c.alpha;
    u.uZoom.value = c.zoom + k * 0.08;
    u.uVel.value = this.vel * -0.7;
    u.uShift.value = k * 0.004;

    this.bgMat.uniforms.uDim.value = c.bgDim;
    this.snowMat.uniforms.uOpacity.value = c.snow;
    this.snowOffset = (this.snowOffset || 0) + this.vel * 0.0016;
    this.snowMat.uniforms.uVel.value = this.snowOffset;

    this.updateReel(time);
    this.postMat.uniforms.uVel.value = 0; // no speed streak: the picture stays sharp while scrolling (owner's call)

    const r = this.renderer;
    r.setRenderTarget(this.rt);
    r.clear();
    r.render(this.scene, this.camera);
    r.render(this.snowScene, this.snowCamera);
    r.setRenderTarget(null);
    r.render(this.postScene, this.camera);
  }
}

Stage.DAY = [
  { at: 0.0, tint: [1.06, 0.97, 0.93], sat: 1.0, leak: [1.0, 0.5, 0.42], night: 0 }, // first light
  { at: 0.22, tint: [1.0, 1.0, 1.0], sat: 1.04, leak: [1.0, 0.66, 0.32], night: 0 }, // morning
  { at: 0.5, tint: [1.02, 1.0, 0.97], sat: 1.05, leak: [1.0, 0.6, 0.25], night: 0 }, // afternoon
  { at: 0.7, tint: [1.1, 0.99, 0.84], sat: 1.08, leak: [1.0, 0.48, 0.14], night: 0 }, // golden hour
  { at: 0.88, tint: [0.92, 0.94, 1.08], sat: 0.92, leak: [0.75, 0.45, 0.85], night: 0.5 }, // blue hour
  { at: 1.0, tint: [0.84, 0.9, 1.12], sat: 0.85, leak: [0.4, 0.45, 0.95], night: 1 }, // night
];
