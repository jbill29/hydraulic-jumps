(() => {
  const cases = [
    ['Undular', 1.05, 1.65, 1.35, 'A lab flume just above critical speed develops a train of surface waves. Look for the small depth rise and nearly zero head loss.'],
    ['Weak', 1.70, 2.45, 2.10, 'A modest jet from a low gate meets slightly deeper water. A small surface roller forms near the first rise.'],
    ['Oscillating', 2.50, 4.45, 3.20, 'Downstream of a gate, the jet can swing between the bed and the surface. Its changing direction sends waves into the receiving channel.'],
    ['Steady', 4.50, 8.95, 6.00, 'A lined stilling basin with matching tailwater can hold a well-developed roller. Compare its energy loss with the weak jump.'],
    ['Strong', 9.00, 15.00, 10.50, 'A fast spillway jet entering a deep receiving basin can create an aerated roller and a rough surface farther downstream.']
  ];
  const container = document.getElementById('jump-cards');
  for (const [name, min, max, start, explanation] of cases) {
    const card = document.createElement('article');
    card.className = 'plot-card jump-example';
    const id = 'example-' + name.toLowerCase();
    card.innerHTML = '<h3>' + name + ' jump</h3><p>' + explanation + '</p>' +
      '<svg viewBox="0 0 400 150" role="img" aria-label="' + name + ' jump side view"></svg>' +
      '<label for="' + id + '">Upstream Froude number</label> <output for="' + id + '"></output>' +
      '<input type="range" id="' + id + '" min="' + min + '" max="' + max + '" step="0.05" value="' + start + '">' +
      '<p class="case-result" aria-live="polite"></p>';
    container.append(card);
    const slider = card.querySelector('input');
    const svg = card.querySelector('svg');
    function render() {
      const fr = Number(slider.value);
      const depth = 0.05;
      const velocity = fr * Math.sqrt(Hydraulics.g * depth);
      const r = Hydraulics.calculateJump({depth, velocity, width:1});
      const scale = 89 / Hydraulics.calculateJump({depth, velocity:max*Math.sqrt(Hydraulics.g*depth), width:1}).depth2;
      const bed = 132, toe = 113;
      const rise = (r.depth2 - depth) * scale;
      const surface = [];
      for (let x = 0; x <= 400; x += 2) {
        const dx = Math.max(0, x - toe);
        const transition = Math.min(1, dx / 82);
        const mean = bed - depth * scale - rise * transition ** 2 * (3 - 2 * transition);
        const amplitude = {Undular:0.48, Weak:0.06, Oscillating:0.22, Steady:0.08, Strong:0.16}[name];
        const ripple = rise * amplitude * Math.sin(dx / 10) * (1 - Math.exp(-dx/16)) * Math.exp(-dx/190);
        surface.push(x + ',' + (mean - ripple).toFixed(2));
      }
      const y = bed - r.depth2 * scale;
      let features = '';
      if (name !== 'Undular') {
        const rx = name === 'Weak' ? 12 : 28, ry = Math.min(14, rise * 0.17);
        features = '<ellipse cx="203" cy="' + (y+ry+7) + '" rx="' + rx + '" ry="' + ry + '" fill="none" stroke="white" stroke-dasharray="4 3"/>';
      }
      if (name === 'Oscillating') {
        features += '<path d="M108 129 Q155 128 190 '+(y+12)+' M108 129 Q155 124 190 129" fill="none" stroke="#edfafa" stroke-dasharray="4 3"/>';
      }
      if (name === 'Strong') {
        for(let i=0;i<36;i++) features += '<circle cx="'+(190+(i*31)%125)+'" cy="'+(y+14+(i*13)%24)+'" r="'+(1+i%3*.55)+'" fill="white" opacity=".7"/>';
      }
      const cue = {Undular:'Surface waves', Weak:'Small roller', Oscillating:'Two jet positions', Steady:'Developed roller', Strong:'Entrained air'}[name];
      svg.innerHTML = '<rect width="400" height="150" rx="6" fill="#e7f2f1"/><polygon points="0,132 '+surface.join(' ')+' 400,132" fill="#187c90"/>'+features+
        '<path d="M0 133 H400" stroke="#465960" stroke-width="4"/><text x="10" y="22">Flow →</text><text x="390" y="22" text-anchor="end">'+cue+'</text>';
      card.querySelector('output').textContent = fr.toFixed(2);
      card.querySelector('.case-result').textContent = 'Inlet speed '+velocity.toFixed(2)+' m/s · Downstream depth '+(100*r.depth2).toFixed(1)+' cm · Energy loss '+(100*r.lossFraction).toFixed(2)+'%';
    }
    slider.addEventListener('input', render);
    render();
  }
})();
