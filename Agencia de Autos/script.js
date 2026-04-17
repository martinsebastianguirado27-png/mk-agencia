// Configuración de Tailwind (vía Script) para mantener consistencia de colores
tailwind.config = {
  theme: {
    extend: {
      colors: {
        carbon: '#121212', carbonLight: '#1a1a1a', carbonMid: '#222222',
        gold: '#C9A84C', goldLight: '#E0C068', goldDark: '#A68A3C',
      },
      fontFamily: {
        outfit: ['Outfit', 'sans-serif'],
        playfair: ['Playfair Display', 'serif'],
      }
    }
  }
};

const defaultConfig = {
  agency_name: 'AGENCIA M.K',
  // Tu número y link personalizado
  whatsapp_number: '2645748559', 
  whatsapp_link: 'https://wa.me/message/BBRCCGTGYBE3D1' 
};

// Datos de los autos
const cars = [
  { id: 1, name: 'Hyundai Genesis Coupe', image: 'https://i.ibb.co/1tq9Y4by/3ab661cc-5b7d-471c-9b3c-e99fa68f0a31.jpg', model: '2014', price: 'Consultar', km: '60.000 km', desc: 'Deportivo de tracción trasera con motor turbo y diseño impactante. Un equilibrio perfecto entre potencia y elegancia.' },
  { id: 2, name: 'Toyota RAV4', image: 'https://i.ibb.co/fd4PNFsW/4676d27f-abb5-4447-9745-f29cc0f82be2.jpg', model: '2015', price: 'Consultar', km: '85.000 km', desc: 'SUV versátil y confiable, ideal para la familia y viajes largos. Calidad japonesa garantizada.' },
  { id: 3, name: 'Volkswagen Senda', image: 'https://i.ibb.co/HDkyWpLc/bc35f2cb-889e-4831-8474-b012ba5ccc36.jpg', model: '1994', price: 'Consultar', km: '150.000 km', desc: 'Un clásico irrompible de la industria nacional. Excelente estado de conservación para coleccionistas o uso diario.' },
  { id: 4, name: 'Chevrolet Astra II', image: 'https://i.ibb.co/xqK2T9L0/86a704a4-f6fb-4bbb-9f30-5c8faaf817b5.jpg', model: '2010', price: 'Consultar', km: '110.000 km', desc: 'Sedán confortable con gran espacio interior y robustez mecánica. Un vehículo fiel para cualquier distancia.' },
  { id: 5, name: 'Peugeot 206', image: 'https://i.ibb.co/rRFFVL7b/bb570583-680c-43e3-b067-3dea70fe0bc8.jpg', model: '2008', price: 'Consultar', km: '120.000 km', desc: 'Hatchback ágil y con diseño atemporal. El balance ideal entre economía y estilo urbano.' },
  { id: 6, name: 'Peugeot 307', image: 'https://i.ibb.co/rKYcvBNy/ff4e03dd-9e69-4e61-8aa7-a8a54cdadbe1.jpg', model: '2011', price: 'Consultar', km: '95.000 km', desc: 'Excelente andar y equipamiento de seguridad. Un referente de confort en su segmento.' },
  { id: 7, name: 'Ford EcoSport', image: 'https://i.ibb.co/QVHnScf/eeb4331b-eb51-40e6-a8c8-aff513fc1c20.jpg', model: '2012', price: 'Consultar', km: '105.000 km', desc: 'La SUV compacta más exitosa, con auxilio exterior y posición de manejo elevada para mayor seguridad.' }
];

// --- FUNCIONES PRINCIPALES ---

function renderCards() {
  const grid = document.getElementById('carGrid');
  if(!grid) return;
  grid.innerHTML = '';

  cars.forEach((car, i) => {
    const card = document.createElement('div');
    card.className = 'car-card fade-up rounded-sm overflow-hidden border border-gray-800 bg-carbonLight transition-all duration-300 hover:border-gold/50';
    card.style.animationDelay = `${i * 0.1}s`;
    
    card.innerHTML = `
      <div class="relative h-64 overflow-hidden group">
        <img src="${car.image}" alt="${car.name}" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
        <div class="absolute inset-0 bg-gradient-to-t from-carbon via-transparent to-transparent opacity-60"></div>
      </div>
      <div class="p-6">
        <div class="flex justify-between items-start mb-3">
          <div>
            <h3 class="text-xl font-bold tracking-tight">${car.name}</h3>
            <p class="text-gray-500 text-sm uppercase tracking-widest">${car.model} · ${car.km}</p>
          </div>
          <span class="text-gold font-bold text-lg">${car.price}</span>
        </div>
        <div class="flex gap-3 mt-6">
          <button onclick="openWhatsApp('${car.name}')" class="flex-1 bg-green-600 hover:bg-green-700 text-white text-xs font-bold py-3 rounded-sm transition-colors uppercase tracking-wider">
            Consultar
          </button>
          <button onclick="showDetail(${car.id})" class="flex-1 border border-gold/30 text-gold hover:bg-gold/10 text-xs font-bold py-3 rounded-sm transition-colors uppercase tracking-wider">
            Ver más
          </button>
        </div>
      </div>`;
    grid.appendChild(card);
  });
  
  if(typeof lucide !== 'undefined') lucide.createIcons();
}

// Función actualizada para usar tu link de mensaje
function openWhatsApp(carName) {
  // Usamos el link directo que me pasaste
  window.open(defaultConfig.whatsapp_link, '_blank');
}

function showDetail(id) {
  const car = cars.find(c => c.id === id);
  const mainView = document.getElementById('mainView');
  const detailView = document.getElementById('detailView');
  
  mainView.style.display = 'none';
  detailView.classList.add('active');
  
  document.getElementById('detailContent').innerHTML = `
    <div class="fade-up">
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <div class="rounded-sm overflow-hidden border border-gray-800 shadow-2xl">
          <img src="${car.image}" class="w-full h-full object-cover">
        </div>
        <div class="flex flex-col justify-center">
          <p class="text-gold text-sm tracking-[0.3em] uppercase mb-2">Vehículo Seleccionado</p>
          <h1 class="text-4xl md:text-5xl font-playfair font-bold mb-4">${car.name}</h1>
          <p class="text-2xl text-gold font-bold mb-6">${car.price}</p>
          
          <div class="grid grid-cols-2 gap-4 mb-8">
            <div class="bg-carbonLight p-4 border border-gray-800">
              <p class="text-gray-500 text-xs uppercase tracking-widest">Año</p>
              <p class="font-bold">${car.model}</p>
            </div>
            <div class="bg-carbonLight p-4 border border-gray-800">
              <p class="text-gray-500 text-xs uppercase tracking-widest">Kilometraje</p>
              <p class="font-bold">${car.km}</p>
            </div>
          </div>
          
          <p class="text-gray-400 leading-relaxed mb-10 text-lg">${car.desc}</p>
          
          <button onclick="openWhatsApp('${car.name}')" class="w-full bg-gold text-carbon font-bold py-4 rounded-sm hover:bg-goldLight transition-all uppercase tracking-[0.2em]">
            Me interesa este vehículo
          </button>
        </div>
      </div>
    </div>
  `;
  window.scrollTo(0, 0);
}

function showMain() {
  const mainView = document.getElementById('mainView');
  const detailView = document.getElementById('detailView');
  
  detailView.classList.remove('active');
  mainView.style.display = 'block';
  window.scrollTo(0, 0);
}

const setupNavbar = () => {
  const navbar = document.getElementById('navbar');
  const root = document.getElementById('appRoot');
  
  if (root) {
    root.addEventListener('scroll', () => {
      if (root.scrollTop > 50) {
        navbar.classList.add('bg-carbon/95', 'backdrop-blur-md', 'border-b', 'border-gray-800');
      } else {
        navbar.classList.remove('bg-carbon/95', 'backdrop-blur-md', 'border-b', 'border-gray-800');
      }
    });
  }
};

document.addEventListener('DOMContentLoaded', () => {
  renderCards();
  setupNavbar();
  document.getElementById('heroSubtitle').innerText = 'Agencia M.K | San Juan';
});