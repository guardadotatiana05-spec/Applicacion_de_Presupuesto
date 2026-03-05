let ingresos = [];
let egresos = [];

class Transaccion {
    constructor(tipo, desc, monto) {
        this.tipo = tipo;
        this.desc = desc;
        this.monto = monto;
    }
}
function cargarFecha() {
const fecha = new Date();
const meses = ["Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio", "Julio", 
 "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre"];
document.getElementById('titulo-fecha').innerText = 
`Presupuesto de ${meses[fecha.getMonth()]} ${fecha.getFullYear()}`;
}


function actualizarApp() {
const totalIng = ingresos.reduce((sum, item) => sum + item.monto, 0);
const totalEgr = egresos.reduce((sum, item) => sum + item.monto, 0);
const presupuesto = totalIng - totalEgr;
const porcentaje = totalIng > 0 ? (totalEgr / totalIng) * 100 : 0;


document.getElementById('presupuesto-valor').innerText = `${presupuesto >= 0 ? '+' : ''} ${presupuesto.toFixed(2)}`;
document.getElementById('total-ingresos').innerText = `+${totalIng.toFixed(2)}`;
document.getElementById('total-egresos').innerText = `-${totalEgr.toFixed(2)}`;
document.getElementById('porcentaje-total').innerText = `${Math.round(porcentaje)}%`;

renderizar(totalIng);
}

function renderizar(totalIng) {
const contIng = document.getElementById('lista-ingresos');
const contEgr = document.getElementById('lista-egresos');

contIng.innerHTML = ingresos.map(i => `
<div class="item-lista"><strong>${i.desc}</strong> <span>+ ${i.monto.toFixed(2)}</span></div>
`).join('');

contEgr.innerHTML = egresos.map(e => {

        const porcentajeDetalle = totalIng > 0
            ? ((e.monto * 100) / totalIng).toFixed(0)
            : 0;

        return `
        <div class="item-lista">
            <strong>${e.desc}</strong>
            <div class="monto-container">
                <span class="monto-egreso">- ${e.monto.toFixed(2)}</span>
                <span class="badge-porcentaje">${porcentajeDetalle}%</span>
            </div>
        </div>
        `;
    }).join('');
}

document.getElementById('form-transaccion').addEventListener('submit', (e) => {
e.preventDefault();
const tipo = document.getElementById('tipo').value;
const desc = document.getElementById('descripcion').value;
const monto = parseFloat(document.getElementById('monto').value);

if (desc && monto > 0) {
  const nuevaTransaccion = new Transaccion(tipo, desc, monto);

if (tipo === 'ingreso') ingresos.push({ desc, monto });
else egresos.push({ desc, monto });

actualizarApp();
 e.target.reset();
 document.getElementById('descripcion').focus();
}
});

function mostrarTab(tipo) {
  const ingresos = document.getElementById('lista-ingresos');
  const egresos = document.getElementById('lista-egresos');
  const botones = document.querySelectorAll('.tab-btn');

  botones.forEach(btn => btn.classList.remove('active'));

  if (tipo === 'ingresos') {
    ingresos.style.display = 'block';
    egresos.style.display = 'none';
    botones[0].classList.add('active');
  } else {
    ingresos.style.display = 'none';
    egresos.style.display = 'block';
    botones[1].classList.add('active');
  }
}

cargarFecha();
actualizarApp(); 
