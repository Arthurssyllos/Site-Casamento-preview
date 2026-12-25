export interface WeddingPhoto {
  id: string;
  src: string;
  alt: string;
  caption: string;
  figure: string;
  objectPosition?: string;
}

export const GIFT_LIST_URL = 'https://lista.havan.com.br/Convidado/ItensListaPresente/977719';
export const GIFT_LIST_CODE = '977719';

export const VENUE = {
  name: 'Villa Limia',
  subtitle: 'Espaço de Eventos',
  street: 'Estrada Amácio Mazzaropi, 3000',
  neighborhood: 'Itapecerica',
  cityState: 'Taubaté - SP',
  cep: 'CEP 12086-020',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Villa+Limia+Espa%C3%A7o+de+Eventos+Estrada+Am%C3%A1cio+Mazzaropi+3000+Taubat%C3%A9+SP',
};

export const WEDDING_DATE_ISO = '2027-05-16T15:00:00-03:00';
export const WEDDING_DATE_LABEL = '16 de maio de 2027';
export const WEDDING_WEEKDAY = 'Domingo';

export const HERO_PHOTO: WeddingPhoto = {
  id: 'hero-couple',
  src: '/assets/aistudio/image_510cfd6b.png',
  alt: 'Caroliny e João Pedro sorrindo juntos sob a luz dourada do fim de tarde',
  caption: 'Caroliny & João Pedro',
  figure: 'Ensaio pré-wedding',
  objectPosition: '50% 18%',
};

export const COUPLE_GALLERY: WeddingPhoto[] = [
  {
    id: 'couple-walk',
    src: '/assets/aistudio/image_c24abde3.png',
    alt: 'João Pedro olhando carinhosamente para Caroliny em uma trilha de pedra cercada de verde',
    caption: 'Entre olhares e risos no caminho de pedra',
    figure: 'Fig. 01',
    objectPosition: '50% 15%',
  },
  {
    id: 'couple-gaze',
    src: '/assets/aistudio/image_53c87278.png',
    alt: 'Caroliny e João Pedro de perfil trocando sorrisos em um jardim iluminado',
    caption: 'A tranquilidade de escolher um ao outro todos os dias',
    figure: 'Fig. 02',
    objectPosition: '50% 15%',
  },
  {
    id: 'couple-canopy',
    src: '/assets/aistudio/image_9afc1fbd.png',
    alt: 'Caroliny e João Pedro abraçados sob a copa das árvores',
    caption: 'Juntos, prontos para o nosso novo capítulo',
    figure: 'Fig. 03',
    objectPosition: '50% 14%',
  },
];

export const VENUE_GALLERY: WeddingPhoto[] = [
  {
    id: 'venue-panorama',
    src: '/assets/aistudio/image_fc3dfda5.png',
    alt: 'Vista panorâmica da Villa Limia com o gramado da cerimônia ao ar livre e as montanhas ao fundo',
    caption: 'Gramado para a cerimônia ao ar livre com vista para as montanhas',
    figure: 'Local 01',
    objectPosition: '50% 50%',
  },
  {
    id: 'venue-pavilion',
    src: '/assets/aistudio/image_6f5d99ea.png',
    alt: 'Salão envidraçado da Villa Limia com cortinas brancas e telhado rústico',
    caption: 'Salão envidraçado com luz natural e pátio em pedra',
    figure: 'Local 02',
    objectPosition: '50% 50%',
  },
  {
    id: 'venue-entrance',
    src: '/assets/aistudio/image_52d7c175.png',
    alt: 'Placa de entrada em madeira da Villa Limia Espaço de Eventos com vista para o vale',
    caption: 'Chegada à Villa Limia entre o verde do interior',
    figure: 'Local 03',
    objectPosition: '50% 45%',
  },
  {
    id: 'venue-sign',
    src: '/assets/aistudio/image_d72e181c.png',
    alt: 'Detalhe da placa artesanal em madeira da Villa Limia Espaço de Eventos',
    caption: 'Detalhe da placa de boas-vindas da Villa Limia',
    figure: 'Local 04',
    objectPosition: '50% 50%',
  },
];

export const ALL_PHOTOS: WeddingPhoto[] = [HERO_PHOTO, ...COUPLE_GALLERY, ...VENUE_GALLERY];
