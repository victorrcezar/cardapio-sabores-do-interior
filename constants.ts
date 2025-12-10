import { MenuItem } from './types';

// Helper to generate food images
// Using specific keywords to get relevant images from unsplash source if possible, or reliable randoms
const getImg = (id: number, width = 600, height = 400, keywords = 'food') => `https://picsum.photos/seed/${id}/${width}/${height}`;

export const BRAND = {
  logoWhite: 'https://static.wixstatic.com/media/1f17f3_6faa2413073c48fdb79b6499a59c3ca1~mv2.png',
  logoBrown: 'https://static.wixstatic.com/media/1f17f3_6d4456f1fe314738a326eba7aa76e21c~mv2.png'
};

export const WHATSAPP_NUMBER = '5573999092463'; // Número atualizado

export const MENU_ITEMS: { [key: string]: MenuItem[] } = {
  // SECTION 2: LANCHES E PRATOS PRINCIPAIS
  snacks: [
    { id: 'm1', title: 'Esfirras abertas e fechadas La-Texas', price: 12.00, description: 'Sabor autêntico e massa leve.', image: 'https://images.unsplash.com/photo-1626509673999-735955b204e4?auto=format&fit=crop&w=600&q=80' },
    { id: 'm2', title: 'Coxinha de frango da Geovanya', price: 10.00, description: 'Recheio generoso com catupiry original.', image: 'https://images.unsplash.com/photo-1695066928811-9a7008638b2d?auto=format&fit=crop&w=600&q=80' },
    { id: 'm3', title: 'Misto egg', price: 12.00, description: 'Pão, presunto, queijo e ovo na chapa.', image: 'https://images.unsplash.com/photo-1525351462161-d21d2cbf847d?auto=format&fit=crop&w=600&q=80' },
    { id: 'm4', title: 'Misto tradicional', price: 10.00, description: 'Clássico pão com presunto e queijo.', image: 'https://images.unsplash.com/photo-1626262986468-d0554c90e363?auto=format&fit=crop&w=600&q=80' },
    { id: 'm5', title: 'Salgados diversos', price: 5.00, description: 'Variedade de sabores fritos na hora.', image: 'https://images.unsplash.com/photo-1563897539633-7374c276c212?auto=format&fit=crop&w=600&q=80' },
    { id: 'm6', title: 'Pão de queijo', price: 5.00, description: 'Mineiro tradicional, crocante e macio.', image: 'https://images.unsplash.com/photo-1598142991823-74b8686d6342?auto=format&fit=crop&w=600&q=80' },
    { id: 'm7', title: 'Chimango', price: 5.00, description: 'Biscoito de goma tradicional do interior.', image: 'https://images.unsplash.com/photo-1605695022666-511736934c9c?auto=format&fit=crop&w=600&q=80' },
    // Moved from Complements (Salgados)
    { id: 'cp1', title: 'Empadas', price: 12.00, image: 'https://images.unsplash.com/photo-1626645738196-c2a7c87a8f58?auto=format&fit=crop&w=400&q=80' },
    { id: 'cp2', title: 'Mini-pizza', price: 12.00, image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&q=80' },
    { id: 'cp3', title: 'Pastel assado', price: 6.00, image: 'https://images.unsplash.com/photo-1626084688975-d143c74ee343?auto=format&fit=crop&w=400&q=80' },
    { id: 'cp4', title: 'Torta de pão', price: 12.00, image: 'https://images.unsplash.com/photo-1574828135898-755c3c138d72?auto=format&fit=crop&w=400&q=80' },
    { id: 'cp5', title: 'Sanduíche natural', price: 12.00, image: 'https://images.unsplash.com/photo-1563884848386-74d322c8e37d?auto=format&fit=crop&w=400&q=80' },
  ],
  // SECTION 3: PRATOS NA CHAPA
  chapa: [
    { id: 'c1', title: 'Pão na chapa com ovo e queijo', price: 7.00, image: 'https://images.unsplash.com/photo-1630404415842-836e5227d860?auto=format&fit=crop&w=600&q=80' },
    { id: 'c2', title: 'Pão na chapa com ovo', price: 5.00, image: 'https://images.unsplash.com/photo-1566812328243-7f2832870162?auto=format&fit=crop&w=600&q=80' },
    { id: 'c3', title: 'Pão na chapa amanteigado', price: 3.50, image: 'https://images.unsplash.com/photo-1588160799865-c35f991f861e?auto=format&fit=crop&w=600&q=80' },
    { id: 'c4', title: 'Pão na chapa com queijo', price: 5.00, image: 'https://images.unsplash.com/photo-1619860601368-b79bc485c276?auto=format&fit=crop&w=600&q=80' },
    { id: 'c5', title: 'Pão com queijo, bacon e carne seca', price: 15.00, description: 'Especialidade da casa.', featured: true, image: 'https://images.unsplash.com/photo-1629707255140-5a98d3600c02?auto=format&fit=crop&w=600&q=80' },
  ],
  // SECTION 4: ESPECIAIS DA CASA
  specials: [
    { id: 's1', title: 'Fatia de quiche', price: 20.00, description: 'Massa brisée leve com recheios variados e cremosos.', image: 'https://static.wixstatic.com/media/1f17f3_63b33c35e6494add825751afa98a7a9c~mv2.png' },
    { id: 's2', title: 'Quiche individual', price: 18.00, description: 'Versão individual perfeita para um almoço leve.', image: 'https://images.unsplash.com/photo-1478749485505-2a903a729c63?auto=format&fit=crop&w=800&q=80' },
    { id: 's3', title: 'Cuscuz simples', price: 20.00, description: 'Tradicional nordestino, fofinho e saboroso.', image: 'https://images.unsplash.com/photo-1564834724105-918b73d1b9e0?auto=format&fit=crop&w=800&q=80' },
    { id: 's4', title: 'Cuscuz up', price: 23.00, description: 'Turbinado com carne seca e queijo coalho gratinado.', featured: true, image: 'https://images.unsplash.com/photo-1596706072115-b7473523f276?auto=format&fit=crop&w=800&q=80' },
  ],
  // SECTION 6: BEBIDAS
  drinks: [
    { id: 'd1', title: 'Sucos de polpa', price: 8.00, description: 'Maracujá, manga, acerola, abacaxi, goiaba, cupuaçu, graviola.', image: 'https://images.unsplash.com/photo-1613478223719-2ab802602423?auto=format&fit=crop&w=600&q=80' },
    { id: 'd2', title: 'Vitamina', price: 10.00, description: 'Cremosa e nutritiva.', image: 'https://images.unsplash.com/photo-1550529519-75294a8731b8?auto=format&fit=crop&w=600&q=80' },
    { id: 'd3', title: 'Suco de laranja (300ml)', price: 12.00, description: 'Natural da fruta.', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80' },
    { id: 'd4', title: 'Suco de laranja (500ml)', price: 18.00, description: 'Jarra para compartilhar.', image: 'https://images.unsplash.com/photo-1621506289937-a8e4df240d0b?auto=format&fit=crop&w=600&q=80' },
    { id: 'd5', title: 'Refrigerante lata', price: 6.00, description: 'Coca-Cola, Guaraná, Schweppes.', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80' },
    { id: 'd6', title: 'Coca-Cola 600ml', price: 8.00, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80' },
    { id: 'd7', title: 'Refrigerante 1L', price: 12.00, description: 'Coca-Cola ou Guaraná.', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80' },
    { id: 'd8', title: 'Monster Energy', price: 12.00, image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80' },
  ],
  // SECTION 7: SOBREMESAS
  desserts: [
    { id: 'ds1', title: 'Fatia de pudim', price: 12.00, description: 'Textura lisinha e sabor inigualável.', image: 'https://static.wixstatic.com/media/1f17f3_6d8fbf483983455599645354698a6437~mv2.png' },
    { id: 'ds2', title: 'Cheesecake', price: 16.00, description: 'Com calda artesanal de frutas vermelhas.', image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=80' },
    { id: 'ds3', title: 'Fatia de torta', price: 18.00, description: 'Chocolate, morango e sabores do dia.', image: 'https://static.wixstatic.com/media/1f17f3_460effa3f6864413a1a4f577fa20217a~mv2.jpg' },
    // Saladas de Frutas (Movidas de volta para Doces/Leves)
    { id: 'cp6', title: 'Salada de frutas 300ml', price: 10.00, image: 'https://images.unsplash.com/photo-1541336032412-2048a678540d?auto=format&fit=crop&w=400&q=80', description: 'Mix de frutas frescas da estação.' },
    { id: 'cp7', title: 'Salada de frutas 400ml', price: 13.00, image: 'https://images.unsplash.com/photo-1572911296767-a7d5dd68903c?auto=format&fit=crop&w=400&q=80', description: 'Porção generosa de frutas selecionadas.' },
  ]
};

export const SOCIAL_LINKS = {
  whatsapp: `https://wa.me/${WHATSAPP_NUMBER}`,
  instagram: 'https://www.instagram.com/saboresdointerior_mn/',
  facebook: '#'
};