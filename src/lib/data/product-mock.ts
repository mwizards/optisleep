import { Product } from '@/types/product';

// OptiSleep - Real product data
export const mockProduct: Product = {
  id: 'opti-sleep',
  slug: 'opti-sleep',
  name: 'OptiSleep',
  tagline: 'Somn profund, natural și fără zahăr',
  description:
    'Jeleu delicios cu gust de coacăze negre, formulat cu melatonină, vitamina B6 și extract de valeriană pentru un somn odihnitor. 100% fără zahăr.',
  price: {
    amount: 89.00,
    currency: 'RON',
    compareAt: 129.00,
  },
  images: {
    hero: '/optisleep-hero.jpg',
    gallery: [
      '/optisleep-hero.jpg',
      '/optisleep-bottle.jpg',
    ],
  },
  benefits: [
    {
      id: '1',
      icon: 'moon',
      title: 'Adormire Rapidă',
      description:
        'Melatonina 2mg te ajută să adormi natural în 15-30 de minute, reglând ciclul somn-veghe.',
    },
    {
      id: '2',
      icon: 'brain',
      title: 'Somn Profund și Odihnitor',
      description:
        'Extractul de valeriană promovează relaxarea și îmbunătățește calitatea somnului, fără dependență.',
    },
    {
      id: '3',
      icon: 'zap',
      title: 'Trezire Energică',
      description:
        'Vitamina B6 suportă funcția normală a sistemului nervos pentru o trezire fără oboseală.',
    },
    {
      id: '4',
      icon: 'heart',
      title: 'Gust Delicios de Coacăze',
      description:
        'Jeleu cu aromă naturală de coacăze negre - plăcerea de a adormi.',
    },
    {
      id: '5',
      icon: 'shield',
      title: '100% Fără Zahăr',
      description:
        'Formulă cu îndulcitori naturali (Lycasin, Sorbitol) - perfect pentru stilul tău de viață sănătos.',
    },
    {
      id: '6',
      icon: 'sparkles',
      title: 'Fără Dependență',
      description:
        'Ingrediente naturale care lucrează cu corpul tău. Sigur pentru utilizare zilnică.',
    },
  ],
  timeline: [
    {
      id: '1',
      time: 'Ziua 1-7',
      title: 'Adaptare Inițială',
      description:
        'Corpul tău începe să recunoască rutina de somn. Adormi mai rapid cu 15-20 minute.',
      metrics: [
        {
          label: 'Timp de Adormire',
          value: '15-20 min mai rapid',
        },
      ],
    },
    {
      id: '2',
      time: 'Săptămâna 2-4',
      title: 'Îmbunătățire Vizibilă',
      description:
        'Ciclurile de somn se regularizează. Te trezești mai odihnit și mai energic.',
      metrics: [
        {
          label: 'Calitate Somn',
          value: '+35%',
        },
        {
          label: 'Energie Dimineață',
          value: '+40%',
        },
      ],
    },
    {
      id: '3',
      time: 'Luna 2',
      title: 'Ritm Sustenabil',
      description:
        'Ritmul circadian natural este stabilit. Adormi și te trezești la aceeași oră.',
      metrics: [
        {
          label: 'Regularitate',
          value: '92%',
        },
      ],
    },
    {
      id: '4',
      time: 'Luna 3+',
      title: 'Performanță Optimă',
      description:
        'Somn de calitate fără efort. Utilizatorii raportează focus maxim și vitalitate.',
      metrics: [
        {
          label: 'Satisfacție Generală',
          value: '96%',
        },
      ],
    },
  ],
  ingredients: [
    {
      id: '1',
      name: 'Melatonină',
      scientificName: 'N-acetyl-5-methoxytryptamine',
      amount: '2mg',
      clinicallyStudied: true,
      benefits: [
        'Reglează ciclul natural somn-veghe',
        'Reduce timpul de adormire cu 7-15 minute',
        'Suportă ritmul circadian sănătos',
        'Sigur și eficient pentru utilizare zilnică',
      ],
    },
    {
      id: '2',
      name: 'Vitamina B6',
      scientificName: 'Pyridoxine Hydrochloride',
      amount: '1.4mg (100% VNR)',
      clinicallyStudied: true,
      benefits: [
        'Suportă funcția normală a sistemului nervos',
        'Contribuie la reducerea oboselii și epuizării',
        'Ajută la reglarea activității hormonale',
        'Esențială pentru sinteza melatoninei naturale',
      ],
    },
    {
      id: '3',
      name: 'Extract de Valeriană',
      scientificName: 'Valeriana officinalis',
      amount: '30mg',
      clinicallyStudied: true,
      benefits: [
        'Promovează relaxarea și calmul',
        'Îmbunătățește calitatea somnului natural',
        'Reduce anxietatea fără efecte secundare',
        'Non-habit forming - fără dependență',
      ],
    },
  ],
  supplementFacts: [
    {
      id: '1',
      nutrient: 'Melatonină',
      amount: '2',
      unit: 'mg',
      dailyValue: '†',
    },
    {
      id: '2',
      nutrient: 'Vitamina B6 (Pyridoxine HCl)',
      amount: '1.4',
      unit: 'mg',
      dailyValue: '100%',
    },
    {
      id: '3',
      nutrient: 'Extract de Valeriană',
      amount: '30',
      unit: 'mg',
      dailyValue: '†',
    },
  ],
  reviews: [
    {
      id: '1',
      author: 'Maria Ionescu',
      rating: 5,
      title: 'În sfârșit dorm toată noaptea!',
      content:
        'Am luptat cu insomnia ani de zile. După doar 2 săptămâni cu OptiSleep, adorm mult mai repede și mă trezesc odihnită. Gustul de coacăze este delicios!',
      date: '15 Ianuarie 2025',
      verified: true,
    },
    {
      id: '2',
      author: 'Andrei Popescu',
      rating: 5,
      title: 'Schimbare majoră pentru recuperare',
      content:
        'Ca sportiv, recuperarea este totul. OptiSleep mi-a îmbunătățit dramatic calitatea somnului. Mă trezesc gata să mă antrenez din greu. Ingredientele naturale îmi dau liniște.',
      date: '12 Ianuarie 2025',
      verified: true,
    },
    {
      id: '3',
      author: 'Elena Dumitrescu',
      rating: 5,
      title: 'Fără treziri la 3 dimineața',
      content:
        'Obișnuiam să mă trezesc de mai multe ori pe noapte. Acum dorm solid 7-8 ore. Faptul că e fără zahăr este un mare plus! Recomand cu încredere!',
      date: '10 Ianuarie 2025',
      verified: true,
    },
    {
      id: '4',
      author: 'Mihai Gheorghe',
      rating: 4,
      title: 'Produs excelent, efect natural',
      content:
        'Nu e o pastilă magică (ceea ce este bine!), dar după o săptămână am observat că adorm mai ușor. Abordare naturală care funcționează. Gustul e surprinzător de plăcut.',
      date: '8 Ianuarie 2025',
      verified: true,
    },
    {
      id: '5',
      author: 'Ioana Marinescu',
      rating: 5,
      title: 'Merită fiecare ban',
      content:
        'Am încercat atât de multe suplimente pentru somn și acesta este singurul care livrează. Calitatea ingredientelor este evidentă. Ceasul meu smart arată cicluri de somn mai profunde.',
      date: '5 Ianuarie 2025',
      verified: true,
    },
    {
      id: '6',
      author: 'Cristian Vasile',
      rating: 5,
      title: 'Eficient și fără dependență',
      content:
        'Valeriana și melatonina mă ajută să mă relaxez seara. Combinat cu vitamina B6, mă simt mult mai energic dimineața. Dorm mai bine ca niciodată. Mulțumesc!',
      date: '3 Ianuarie 2025',
      verified: true,
    },
  ],
  trustBadges: [
    {
      id: '1',
      icon: 'shield',
      label: 'Testat de Terți',
    },
    {
      id: '2',
      icon: 'truck',
      label: 'Livrare Gratuită',
    },
    {
      id: '3',
      icon: 'rotate',
      label: 'Retur 60 Zile',
    },
    {
      id: '4',
      icon: 'award',
      label: 'Certificat GMP',
    },
    {
      id: '5',
      icon: 'leaf',
      label: 'Vegan',
    },
  ],
  seo: {
    title: 'Premium Sleep Complex - Natural Sleep Support Supplement',
    description:
      'Transform your sleep with our scientifically-formulated Premium Sleep Complex. Featuring melatonin, magnesium, L-theanine, and adaptogens for deep, restorative rest.',
    keywords: [
      'sleep supplement',
      'natural sleep aid',
      'melatonin',
      'magnesium glycinate',
      'sleep quality',
      'insomnia relief',
    ],
    ogImage: '/optisleep-hero.jpg',
    schema: {
      '@type': 'Product',
      name: 'Premium Sleep Complex',
      description:
        'Experience transformative rest with our scientifically-formulated blend of premium ingredients.',
      image: '/optisleep-hero.jpg',
      brand: {
        '@type': 'Brand',
        name: 'OptiSleep',
      },
      offers: {
        '@type': 'Offer',
        price: 49.99,
        priceCurrency: 'USD',
      },
    },
  },
  shopify: {
    productId: '7234567890123',
    variantId: '41234567890123',
  },
};
