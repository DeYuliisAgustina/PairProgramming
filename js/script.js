const f = document.getElementById('habitForm'), 
      s = document.getElementById('snackbar'), 
      g = document.getElementById('grafico');
let chart, data = JSON.parse(localStorage.getItem('habitos') || '[]');

// Evitar fechas futuras
fecha.max = new Date().toISOString().split('T')[0];

// Mostrar datos al iniciar
render();

f.onsubmit = e => {
  e.preventDefault();
  const entrada = {
    agua: +agua.value,
    pasos: +pasos.value,
    sueno: +sueno.value,
    fecha: fecha.value
  };
  // Validar: nada en 0, nada vacío
  if(Object.values(entrada).some(v=>!v) || new Date(entrada.fecha) > new Date()) {
    mostrar('Datos inválidos');
    return;
  }
  data.push(entrada);
  localStorage.setItem('habitos', JSON.stringify(data));
  render();
  f.reset();
  mostrar('✔️ Datos añadidos');
};

// Mostrar snackbar
function mostrar(msg) {
  s.textContent = msg; s.className = "show";
  setTimeout(()=>s.className = "", 1200);
}

// Graficar
function render() {
  if(chart) chart.destroy();
  if(!data.length) return;
  // Ordenar por fecha (opcional)
  let labels = data.map(d => d.fecha);
  let aguas  = data.map(d => d.agua);
  let pasos  = data.map(d => d.pasos);
  let suenos = data.map(d => d.sueno);
  chart = new Chart(g, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {label:'Agua (ml)', data:aguas, borderWidth:1},
        {label:'Pasos', data:pasos, borderWidth:1},
        {label:'Sueño (h)', data:suenos, borderWidth:1}
      ]
    },
    options: {
      responsive: false,
      plugins: { legend: {labels:{color:'#fff'}}},
      scales: { x: {ticks:{color:'#fff'}}, y:{ticks:{color:'#fff'}}}
    }
  });
}