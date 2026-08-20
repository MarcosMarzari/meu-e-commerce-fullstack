export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  rating: number;
  reviewCount: number;
  category: string;
  brand: string;
  thumbnail: string;
  images: string[];
  stock: number;
  discount: number;
  featured: boolean;
  freeShipping: boolean;
  tags: string[];
}

const categoryNames = [
  'Eletrônicos',
  'Casa',
  'Moda',
  'Esportes',
  'Beleza',
  'Jogos',
  'Bebês',
  'Automotivo',
  'Office',
  'Decoração',
] as const;

const brands = ['Nova', 'Aural', 'Zenith', 'Max', 'Prime', 'Nex', 'Luna', 'Orbit', 'Urban', 'Eco'];

const productSeeds: Record<string, string[]> = {
  Eletrônicos: ['Smartwatch', 'Fone Bluetooth', 'Notebook', 'Tablet', 'Câmera', 'Projetor', 'Console', 'Monitor', 'Teclado', 'Mouse'],
  Casa: ['Lâmpada', 'Cafeteira', 'Ventilador', 'Aspirador', 'Purificador', 'Liquidificador', 'Ferro', 'Panela', 'Cortina', 'Sofá'],
  Moda: ['Jaqueta', 'Tênis', 'Bolsa', 'Relógio', 'Boné', 'Moletom', 'Calça', 'Sungas', 'Mochila', 'Sandália'],
  Esportes: ['Bicicleta', 'Yoga Mat', 'Halter', 'Tenda', 'Bola', 'Pé de Chuva', 'Roupas de Corrida', 'Bebedouro', 'Garrafa', 'Corda'],
  Beleza: ['Kit Skincare', 'Secador', 'Escova', 'Perfume', 'Sérum', 'Kit Maquiagem', 'Pente', 'Creme', 'Máscara', 'Fragrância'],
  Jogos: ['Controle', 'Headset Gamer', 'Cadeira Gamer', 'Monitor 4K', 'Teclado Mecânico', 'Mouse Gamer', 'Webcam', 'Volante', 'Microfone', 'Suporte'],
  Bebês: ['Carrinho', 'Chupeta', 'Mamadeira', 'Móbile', 'Kit de Banho', 'Body', 'Berço', 'Caminhão', 'Cobertor', 'Brinquedo'],
  Automotivo: ['Capas', 'Aquecedor', 'GPS', 'Kit de Limpeza', 'Câmera', 'Bateria', 'Volante', 'Borracha', 'Luz LED', 'Organizador'],
  Office: ['Mesa', 'Cadeira', 'Estabilizador', 'Scanner', 'Impressora', 'Webcam', 'Hub USB', 'Projetor', 'Luminária', 'Papelaria'],
  Decoração: ['Quadro', 'Vaso', 'Almofada', 'Candeeiro', 'Espelho', 'Relógio', 'Tapete', 'Lustre', 'Estante', 'Prateleira'],
};

const variants = ['Premium', 'Pro', 'Max', 'Ultra', 'Essentials', 'Plus', 'Classic', 'Air', 'Eco', 'Flex'];
const adjective = ['Modern', 'Smart', 'Compact', 'Essencial', 'Conforto', 'Minimal', 'Digital', 'Studio', 'Elite', 'Daily'];

function makeImage(category: string, id: number, variant: number) {
  const seeds = [
    'electronics',
    'home',
    'fashion',
    'sports',
    'beauty',
    'gaming',
    'baby',
    'automotive',
    'office',
    'decor',
  ];

  const seed = seeds[(id + variant) % seeds.length] || category.toLowerCase();
  return `https://images.unsplash.com/photo-${(id * 13 + variant * 7) % 1000 + 1000000000}?auto=format&fit=crop&w=900&q=80&crop=entropy&seed=${seed}`;
}

function buildCatalog() {
  const items: Product[] = [];

  for (let index = 1; index <= 1000; index += 1) {
    const category = categoryNames[(index - 1) % categoryNames.length];
    const seedList = productSeeds[category];
    const baseName = seedList[(index - 1) % seedList.length];
    const brand = brands[(index * 3) % brands.length];
    const variant = variants[(index * 5) % variants.length];
    const tagA = adjective[(index * 2) % adjective.length];
    const title = `${brand} ${baseName} ${variant} ${tagA}`.trim();
    const priceBase = 39 + ((index * 29) % 1200) + (category.length % 100) * 2;
    const price = Number((priceBase + (index % 7) * 12.5).toFixed(2));
    const rating = Number((3.6 + ((index * 17) % 18) / 10).toFixed(1));
    const reviewCount = 120 + (index * 17) % 4500;
    const stock = 4 + (index * 13) % 140;
    const discount = index % 5 === 0 ? 10 + ((index * 7) % 25) : 0;
    const featured = index % 6 === 0 || index <= 12;
    const freeShipping = index % 4 !== 0;
    const thumbnail = makeImage(category, index, 1);
    const images = [thumbnail, makeImage(category, index, 2), makeImage(category, index, 3)];
    const description = `Produto ${title} com acabamento premium, design moderno e tecnologia para uso diário com alta qualidade e conforto.`;

    items.push({
      id: index,
      title,
      description,
      price,
      rating,
      reviewCount,
      category,
      brand,
      thumbnail,
      images,
      stock,
      discount,
      featured,
      freeShipping,
      tags: [category.toLowerCase(), tagA.toLowerCase(), 'entrega-rápida'],
    });
  }

  return items;
}

export function calculateShipping(cep: string, subtotal: number) {
  const digits = cep.replace(/\D/g, '');
  const cityFactor = digits ? Number(digits[0] || '1') : 1;
  const baseFee = subtotal >= 250 ? 0 : 19.9;
  const regionalFee = cityFactor * 3.6;
  const percentFee = subtotal > 200 ? subtotal * 0.04 : subtotal * 0.08;
  const fee = Number(Math.max(baseFee + regionalFee + percentFee, 12.9).toFixed(2));
  const deliveryDays = 2 + ((Number(digits.slice(-1)) || 4) % 5);

  return {
    fee,
    deliveryDays,
    free: subtotal >= 250,
    eta: `${deliveryDays} a ${deliveryDays + 2} dias úteis`,
    label: subtotal >= 250 ? 'Frete grátis' : 'Frete calculado',
  };
}

export async function fetchAllProducts(): Promise<Product[]> {
  return buildCatalog();
}
