// The singer of the app, drawn from the same dots. Two sliders turn the voice
// and the music into dust, as a finger does in the app.
(async () => {
  const canvas = document.getElementById('singer');
  const voice = document.getElementById('voice');
  const music = document.getElementById('music');
  const paint = canvas.getContext('2d');
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const file = await fetch('assets/dots.bin');
  if (!file.ok) return;
  const data = new Uint8Array(await file.arrayBuffer());

  const V = 4300, M = 3000, extras = (V * 2 + M) * 2, held = extras + V * 4;
  const reds = ['#ff3f4e', '#ff6b57', '#d81e3c', '#ff9a6b', '#960e2c'];
  const blues = ['#2b4dff', '#4f8bff', '#1730b8', '#38b6ff'];
  const at = (i) => data[i] / 255 - .5;
  // A fixed series of numbers, so that the dust looks the same every time.
  let seed = 7;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const dots = [];
  for (let i = 0; i < V; i++) {
    dots.push({ x: at(i * 2), y: at(i * 2 + 1), z: at(extras + V + i),
      color: reds[data[extras + i]], jaw: data[extras + V * 2 + i] / 255,
      hand: data[extras + V * 3 + i] / 255, sings: true });
  }
  for (let i = 0; i < M; i++) {
    dots.push({ x: at(held + i * 2), y: at(held + i * 2 + 1), z: at(held + M * 3 + i),
      color: blues[data[held + M * 2 + i]], jaw: 0, hand: 0, sings: false });
  }
  for (const dot of dots) {
    dot.order = random();
    dot.side = random() - .5;
    dot.fall = random();
  }
  dots.sort((a, b) => a.z - b.z);

  let shownVoice = 1, shownMusic = 1, frame = 0;
  function draw(ms) {
    frame = 0;
    const ratio = Math.min(devicePixelRatio || 1, 2);
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (canvas.width !== Math.round(width * ratio)) canvas.width = Math.round(width * ratio);
    if (canvas.height !== Math.round(height * ratio)) canvas.height = Math.round(height * ratio);
    paint.setTransform(ratio, 0, 0, ratio, 0, 0);
    paint.clearRect(0, 0, width, height);
    const t = still.matches ? 0 : ms / 1000;
    const ease = still.matches ? 1 : .12;
    shownVoice += (voice.value / 100 - shownVoice) * ease;
    shownMusic += (music.value / 100 - shownMusic) * ease;
    const scale = Math.min(width * 1.05, height * .94);
    const turn = Math.sin(t * .6) * .16;
    const beat = Math.max(0, Math.sin(t * 7)) * (.5 + .5 * Math.sin(t * 1.7));
    const strum = Math.sin(t * 9) * .012;
    const size = Math.max(1, scale / 330);
    for (const dot of dots) {
      // A dot leaves when the volume falls below its place in the order.
      const gone = Math.min(1, Math.max(0, (dot.order - (dot.sings ? shownVoice : shownMusic)) * 3 + .02));
      const away = gone <= .02 ? 0 : gone;
      if (away >= 1) continue;
      let x = dot.x * Math.cos(turn) + dot.z * Math.sin(turn) * .5;
      let y = dot.y;
      if (!still.matches) y += beat * .016 * dot.jaw * shownVoice + strum * dot.hand * shownMusic;
      x += dot.side * away * .5;
      y += away * away * (.2 + dot.fall * .5);
      paint.globalAlpha = 1 - away;
      paint.fillStyle = dot.color;
      paint.beginPath();
      paint.arc(width / 2 + x * scale, height / 2 + y * scale, size * (1 + dot.z * .5), 0, 7);
      paint.fill();
    }
    paint.globalAlpha = 1;
    if (!still.matches && visible && !document.hidden) ask();
  }
  const ask = () => { if (!frame) frame = requestAnimationFrame(draw); };
  let visible = true;
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) ask();
  }).observe(canvas);
  document.addEventListener('visibilitychange', ask);
  addEventListener('resize', ask);
  still.addEventListener('change', ask);
  voice.addEventListener('input', ask);
  music.addEventListener('input', ask);
  ask();
})();
