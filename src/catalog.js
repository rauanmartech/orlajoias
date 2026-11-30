export const products = [
  { id: 'anel-onda', name: 'Anel Onda', category: 'Anéis', audience: 'Feminino', price: 18900, detail: 'Dourado polido', description: 'Uma faixa larga de contorno ondulado. A superfície polida acompanha as curvas e reflete a luz a cada movimento da mão.' },
  { id: 'brincos-gota', name: 'Brincos Gota', category: 'Brincos', audience: 'Feminino', price: 15900, detail: 'Dourado polido', description: 'Um par de gotas douradas de volume arredondado. O desenho liso fica rente ao lóbulo e destaca o brilho do metal.' },
  { id: 'colar-orvalho', name: 'Colar Orvalho', category: 'Colares', audience: 'Feminino', price: 21900, detail: 'Dourado e pérola', description: 'Uma pérola de contorno irregular pende de uma corrente dourada fina. O contraste entre a textura da pérola e a delicadeza dos elos define a peça.' },
  { id: 'bracelete-eixo', name: 'Bracelete Eixo', category: 'Braceletes', audience: 'Masculino', price: 24900, detail: 'Prateado escovado', description: 'Bracelete aberto de faixa larga, com extremidades retas e acabamento prateado escovado. A curva contínua acompanha o pulso.' },
  { id: 'pulseira-elo', name: 'Pulseira Elo', category: 'Pulseiras', audience: 'Feminino', price: 17900, detail: 'Elos dourados', description: 'Elos ovais alongados formam uma corrente de ritmo aberto. O acabamento dourado ressalta cada elo, e o fecho lagosta completa a pulseira.' },
  { id: 'anel-marco', name: 'Anel Marco', category: 'Anéis', audience: 'Masculino', price: 19900, detail: 'Prateado liso', description: 'Sinete prateado com topo retangular de cantos arredondados. A face lisa encontra as laterais em um desenho de linhas limpas.' }
];

export const categories = [
  ['Todas', 'grid'], ['Anéis', 'ring'], ['Brincos', 'earrings'], ['Colares', 'necklace'],
  ['Pulseiras', 'bracelet'], ['Braceletes', 'cuff']
];

export const views = { studio: 'Estúdio', tecido: 'Sobre tecido', uso: 'Em uso' };
export const productPhoto = (id, view = 'studio') => `/images/produtos/${id}-${view}.webp`;
const currency = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
export const money = cents => currency.format(cents / 100);
