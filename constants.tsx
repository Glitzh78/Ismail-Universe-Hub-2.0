
import { Character, Scene, Team } from './types';

export const CHARACTERS: Character[] = [
  // KARAKTER UTAMA
  {
    id: 'zaky',
    name: 'Zaky (Bulan Boy/Raja Langit)',
    power: 'Elemen Bulan, Awan, Bintang, dan Langit',
    description: 'Tokoh utama yang memiliki kekuatan elemen bulan, awan, bintang, dan langit. Ia mencapai Fase 3 dan mendapat gelar Raja Langit.',
    color: 'sky-400',
    category: 'Utama'
  },
  {
    id: 'fadhil',
    name: 'Fadhil (DhilDhol/Master Api)',
    power: 'Api & TamStep',
    description: 'Sahabat Zaky yang memiliki kekuatan api. Menguasai teknik bertarung TamStep.',
    color: 'red-500',
    category: 'Utama'
  },
  {
    id: 'affan',
    name: 'Affan (Master Abadi Air)',
    power: 'Elemen Air',
    description: 'Sahabat Zaky yang awalnya dikira pengemis, memiliki kekuatan elemen air. Ia mencapai Fase 3.',
    color: 'blue-500',
    category: 'Utama'
  },
  {
    id: 'ghojo',
    name: 'Ghojo',
    power: 'Galaxy, Quantum, dan Voltage',
    description: 'Anggota tim Zaky yang memiliki kekuatan kosmik Galaxy, Quantum, dan Voltage.',
    color: 'indigo-500',
    category: 'Utama'
  },

  // MENTOR DAN TOKOH MILITER
  {
    id: 'dadqim',
    name: 'Master Coach Dadqim',
    power: 'Latihan Fase 2',
    description: 'Guru pertama Zaky yang melatihnya mencapai Fase 2.',
    color: 'amber-600',
    category: 'Mentor & Militer'
  },
  {
    id: 'lalun',
    name: 'Jendral Lalun (Laksamana Lalun)',
    power: 'Pemimpin Ahonok',
    description: 'Pemimpin prajurit Ahonok yang membimbing tim Zafaaff.',
    color: 'slate-400',
    category: 'Mentor & Militer'
  },
  {
    id: 'tedi',
    name: 'Jendral Tedi',
    power: 'Gempa Tanah',
    description: 'Guru di akademi yang menjadi mentor pengganti Jendral Lalun.',
    color: 'orange-800',
    category: 'Mentor & Militer'
  },
  {
    id: 'rezky',
    name: 'Master Rezky',
    power: 'Kera Raksasa',
    description: 'Awalnya membantu Zaky, namun berkhianat menjadi kera raksasa.',
    color: 'brown-600',
    category: 'Mentor & Militer'
  },
  {
    id: 'citut',
    name: 'Citut',
    power: 'Elemen Bumi (Golem)',
    description: 'Prajurit legendaris berkekuatan elemen bumi (golem).',
    color: 'stone-500',
    category: 'Mentor & Militer'
  },
  {
    id: 'zaidaun',
    name: 'Zaidaun',
    power: 'Penguasa Daun & DuanStep',
    description: 'Master legendaris dengan teknik bertarung DuanStep.',
    color: 'emerald-500',
    category: 'Mentor & Militer'
  },

  // MUSUH DAN ANTAGONIS
  {
    id: 'rapip',
    name: 'Rapip Man (Raja Matahari)',
    power: 'Energi Matahari',
    description: 'Bos terkuat di Kuil Matahari.',
    color: 'yellow-500',
    category: 'Musuh'
  },
  {
    id: 'jabar',
    name: 'Jabar (Jawir)',
    power: 'Kegelapan & Kapak',
    description: 'Sosok hitam pembawa kapak dari Negeri Kegelapan.',
    color: 'zinc-900',
    category: 'Musuh'
  },
  {
    id: 'iqoq',
    name: 'IQOQ',
    power: 'Elemen Melati',
    description: 'Anggota Tim Rancanaola berkekuatan melati.',
    color: 'pink-300',
    category: 'Musuh'
  },
  {
    id: 'silma',
    name: 'Silma',
    power: 'Pemimpin Desa Silb',
    description: 'Pemimpin Desa Silb yang berkhianat kepada Ras Jrub.',
    color: 'teal-800',
    category: 'Musuh'
  },
  {
    id: 'syidra',
    name: 'Syidra',
    power: 'Palu 10 MegaTon',
    description: 'Monster berbentuk anak kecil pembawa palu raksasa.',
    color: 'red-700',
    category: 'Musuh'
  },
  {
    id: 'ranshi',
    name: 'Ranshi',
    power: 'Ejekan',
    description: 'Teman sekolah Zaky yang mengejeknya di awal.',
    color: 'slate-500',
    category: 'Musuh'
  },

  // MONSTER (RAS JRUB & TITAN)
  {
    id: 'rally',
    name: 'Rally (Shadow Titan)',
    power: 'Raksasa Burj Khalifa',
    description: 'Mahluk raksasa sebesar Burj Khalifa.',
    color: 'black',
    category: 'Monster'
  },
  {
    id: 'amim',
    name: 'Amim',
    power: 'Monster Titan',
    description: 'Saudara monster Rally yang dibawa oleh IQOQ.',
    color: 'gray-800',
    category: 'Monster'
  },
  {
    id: 'danzai',
    name: 'Danzai (Black Golem)',
    power: 'Kulit Batu',
    description: 'Mahluk kulit batu di hutan Andi\'s Forrest.',
    color: 'neutral-700',
    category: 'Monster'
  },

  // KARAKTER PENDUKUNG LAINNYA
  {
    id: 'abgi',
    name: 'Abgi (Gi)',
    power: 'Keris Legendaris',
    description: 'Pemimpin desa yang memberikan keris kepada Zaky.',
    color: 'amber-400',
    category: 'Pendukung'
  },
  {
    id: 'sirtam',
    name: 'Sirtam',
    power: 'Kecepatan Cahaya',
    description: 'Kucing tercepat di dunia yang menjadi teman.',
    color: 'cyan-400',
    category: 'Pendukung'
  },
  {
    id: 'davied',
    name: 'Davied',
    power: 'Tim 969',
    description: 'Anggota Tim 969 yang tewas dibunuh oleh IQOQ.',
    color: 'slate-300',
    category: 'Pendukung'
  },
  {
    id: 'dhori',
    name: 'Dhori',
    power: 'Anggota Tim 969',
    description: 'Pendukung setia dari Tim 969.',
    color: 'slate-200',
    category: 'Pendukung'
  },
  {
    id: 'diki',
    name: 'Diki',
    power: 'Anggota Tim 969',
    description: 'Anggota strategis dari Tim 969.',
    color: 'slate-100',
    category: 'Pendukung'
  },
  {
    id: 'kawasar',
    name: 'Kawasar',
    power: 'Imajinasi',
    description: 'Anggota Tim Rancanaola dengan kekuatan imajinasi.',
    color: 'fuchsia-500',
    category: 'Pendukung'
  },
  {
    id: 'oer',
    name: 'Oer',
    power: 'Harimau Super',
    description: 'Harimau super cepat pemberian Silma.',
    color: 'orange-500',
    category: 'Pendukung'
  },
  {
    id: 'favi',
    name: 'Favi',
    power: 'Penjaga Kuil',
    description: 'Penjaga kuil tempat Fadhil berlatih.',
    color: 'teal-500',
    category: 'Pendukung'
  }
];

export const TEAMS: Team[] = [
  {
    id: 'team_zafaaff',
    name: 'Tim Zafaaff',
    members: ['Zaky', 'Fadhil', 'Affan', 'Ghojo'],
    description: 'Tim legendaris pelindung Ahonok. Seluruh anggota adalah pria berambut hitam dengan Phase kekuatan tinggi.',
    color: 'sky-500'
  },
  {
    id: 'team_969',
    name: 'Tim 969',
    members: ['Davied', 'Dhori', 'Diki'],
    description: 'Tim elit pria berambut hitam dari akademi yang kompak menghadapi ancaman.',
    color: 'slate-400'
  },
  {
    id: 'team_rancanaola',
    name: 'Tim Rancanaola',
    members: ['IQOQ', 'Kawasar'],
    description: 'Tim misterius dengan kekuatan elemen melati dan imajinasi.',
    color: 'pink-500'
  },
  {
    id: 'power_academy',
    name: 'Power Academy',
    members: ['Seluruh Murid & Master'],
    description: 'Akademi pria berambut hitam di pulau melayang. Tempat mengasah Phase kekuatan di atas awan Ahonok.',
    color: 'indigo-500'
  }
];

export const SCENES: Scene[] = [
  {
    id: 'floating_academy',
    name: 'Power Academy (Pulau Melayang)',
    description: 'Pulau-pulau melayang futuristik dengan jembatan putih elegan dan inti energi bercahaya.'
  },
  {
    id: 'sun_temple',
    name: 'Kuil Matahari',
    description: 'Kuil kuno tempat pertempuran melawan Rapip Man.'
  },
  {
    id: 'dark_realm',
    name: 'Negeri Kegelapan',
    description: 'Dunia hitam pekat tempat Jabar bersembunyi.'
  },
  {
    id: 'andi_forest',
    name: 'Hutan Andi\'s Forrest',
    description: 'Hutan lebat berisikan monster batu Danzai.'
  },
  {
    id: 'ahonok_city',
    name: 'Kota Ahonok',
    description: 'Pusat peradaban yang diserang oleh Shadow Titan Rally.'
  },
  {
    id: 'silb_village',
    name: 'Desa Silb',
    description: 'Desa tersembunyi yang memiliki rahasia pengkhianatan.'
  }
];

export const NOVEL_LORE = {
  title: "Bulan Dan Langit",
  author: "Arvio Magani Rallytama & Muhammad Ghazi Daris Hamizan",
  summary: "Kisah petualangan pahlawan pria berambut hitam dalam melindungi dunia dari kehancuran."
};
