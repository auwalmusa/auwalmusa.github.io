(() => {
  const byId = id => document.getElementById(id);
  const slider = byId('time');
  const reset = byId('reset');
  if (!window.system14 || !slider) return;
  const raw = Uint8Array.from(atob(window.system14), c => c.charCodeAt(0));
  const samples = new DataView(raw.buffer);
  const last = Number(slider.max);
  if (raw.length !== 4 * (last + 1)) return;
  const minIndex = Number(slider.defaultValue);
  const volts = n => (n / 1000).toFixed(3) + ' V';
  const y = mv => 36 + (27000 - mv) * 0.073;
  function render(i) {
    const pack = samples.getUint16(4 * i, true);
    const sum = samples.getUint16(4 * i + 2, true);
    const time = new Date(Date.UTC(2018, 7, 12, 12, 0, 5 * i));
    const clock = time.getUTCDate() + ' Aug · ' + time.toISOString().slice(11, 19);
    const gap = volts(pack - sum);
    slider.value = String(i);
    byId('pointer').setAttribute('transform', 'translate(' + (50 + 540 * i / last) + ' 0)');
    byId('p1').setAttribute('cy', y(pack));
    byId('p2').setAttribute('cy', y(sum));
    byId('pack').textContent = volts(pack);
    byId('sum').textContent = volts(sum);
    byId('gap').textContent = gap + ' gap';
    byId('clock').textContent = clock;
    slider.setAttribute('aria-valuetext', clock + ', pack ' + volts(pack) + ', cell sum ' + volts(sum) + ', gap ' + gap);
  }
  function inspect(event) {
    const bounds = slider.getBoundingClientRect();
    const x = Math.min(1, Math.max(0, (event.clientX - bounds.left) / bounds.width));
    render(Math.round(x * last));
  }
  slider.hidden = reset.hidden = false;
  byId('hint').textContent = 'Drag or use the arrow keys';
  slider.addEventListener('input', () => render(Number(slider.value)));
  slider.addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && e.buttons === 0) inspect(e); });
  reset.addEventListener('click', () => render(minIndex));
  window.addEventListener('pageshow', () => render(Number(slider.value)));
  render(minIndex);
})();
