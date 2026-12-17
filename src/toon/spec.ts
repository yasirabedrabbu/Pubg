export type ToonSpec = {
  id: string;
  skin: [string, string, string]; // base, shade, light
  hair: string;
  hairStyle: 'short' | 'side' | 'curly' | 'bun' | 'long' | 'bald' | 'topi' | 'saree';
  facial: 'none' | 'moustache' | 'stubble' | 'greyBeard' | 'whiteBeard';
  age: 0 | 1 | 2;
  female: boolean;
  height: number;
  build: number;
  outfit: {
    type: 'shirt' | 'checkShirt' | 'panjabi' | 'saree' | 'tshirt' | 'kurta';
    c1: string;
    c2: string;
    c3: string;
    sleeve: 'long' | 'short' | 'rolled';
  };
  bottom: {type: 'pants' | 'jeans' | 'lungi' | 'saree'; c1: string; c2: string};
  shoes: string;
  acc: ('glasses' | 'bindi' | 'bangles' | 'watch' | 'gamcha' | 'pencil' | 'beads' | 'shawl' | 'chain')[];
};

const skinA: [string, string, string] = ['#c98a58', '#a96e42', '#e0a879']; // warm medium
const skinB: [string, string, string] = ['#d49a68', '#b47a4c', '#e8b88c'];
const skinC: [string, string, string] = ['#b9794a', '#975f36', '#d19a6e'];

export const TOON: Record<string, ToonSpec> = {
  shirin: {
      id: 'shirin', skin: skinB, hair: '#1b1310', hairStyle: 'bun', facial: 'none', age: 0, female: true, height: 0.92, build: 0.94,
    outfit: {type: 'saree', c1: '#2b8a68', c2: '#d4463a', c3: '#e8b23a', sleeve: 'short'},
    bottom: {type: 'saree', c1: '#2b8a68', c2: '#d4463a'}, shoes: '#6a4a33', acc: ['bindi', 'bangles'],
  },
  amena: {
      id: 'amena', skin: ['#c08a5c', '#9d6c44', '#d6a67c'], hair: '#b8b4ae', hairStyle: 'saree', facial: 'none', age: 2, female: true, height: 0.88, build: 1.02,
    outfit: {type: 'saree', c1: '#e6e0d0', c2: '#74808f', c3: '#cfc9ba', sleeve: 'short'},
    bottom: {type: 'saree', c1: '#e6e0d0', c2: '#74808f'}, shoes: '#5c4c3c', acc: ['glasses', 'bangles'],
  },
  mitu: {
      id: 'mitu', skin: skinB, hair: '#1d120d', hairStyle: 'bun', facial: 'none', age: 0, female: true, height: 0.82, build: 0.86,
    outfit: {type: 'kurta', c1: '#8b57b8', c2: '#f2c94c', c3: '#f3d9ff', sleeve: 'short'},
    bottom: {type: 'pants', c1: '#3d3552', c2: '#2a2440'}, shoes: '#e8e2d6', acc: ['bindi', 'bangles'],
  },
  tania: {
      id: 'tania', skin: skinB, hair: '#1b1210', hairStyle: 'long', facial: 'none', age: 0, female: true, height: 0.9, build: 0.88,
    outfit: {type: 'kurta', c1: '#1c8a86', c2: '#f2c94c', c3: '#d5f5f0', sleeve: 'short'},
    bottom: {type: 'pants', c1: '#29405c', c2: '#1d2e42'}, shoes: '#7a4a32', acc: ['bindi', 'bangles'],
  },
  sajib: {
      id: 'sajib', skin: skinA, hair: '#17110d', hairStyle: 'short', facial: 'none', age: 0, female: false, height: 0.96, build: 0.96,
    outfit: {type: 'checkShirt', c1: '#3f74b8', c2: '#e9eff7', c3: '#2f5c96', sleeve: 'rolled'},
    bottom: {type: 'pants', c1: '#2c3445', c2: '#1f2532'}, shoes: '#3b2b1f', acc: ['watch'],
  },
  matin: {
      id: 'matin', skin: skinC, hair: '#17110d', hairStyle: 'side', facial: 'moustache', age: 1, female: false, height: 0.94, build: 1.1,
    outfit: {type: 'checkShirt', c1: '#88936a', c2: '#eef0e0', c3: '#6f7a54', sleeve: 'long'},
    bottom: {type: 'lungi', c1: '#3f6f8e', c2: '#dce8ee'}, shoes: '#4a3524', acc: ['glasses', 'watch'],
  },
  rayhan: {
      id: 'rayhan', skin: skinA, hair: '#15100c', hairStyle: 'side', facial: 'none', age: 0, female: false, height: 0.88, build: 0.94,
    outfit: {type: 'tshirt', c1: '#e87b2c', c2: '#ffd45c', c3: '#b95a16', sleeve: 'short'},
    bottom: {type: 'jeans', c1: '#2f4b78', c2: '#243a5c'}, shoes: '#f2efe8', acc: ['chain'],
  },
  rifat: {
      id: 'rifat', skin: skinB, hair: '#17110d', hairStyle: 'curly', facial: 'none', age: 0, female: false, height: 0.68, build: 0.9,
    outfit: {type: 'tshirt', c1: '#d23b32', c2: '#ffd23f', c3: '#a52a22', sleeve: 'short'},
    bottom: {type: 'pants', c1: '#2f3d63', c2: '#212c48'}, shoes: '#b3342c', acc: [],
  },
  bacchu: {
      id: 'bacchu', skin: skinA, hair: '#16110d', hairStyle: 'short', facial: 'stubble', age: 0, female: false, height: 0.92, build: 1.18,
    outfit: {type: 'shirt', c1: '#4e8a55', c2: '#dcefd6', c3: '#386640', sleeve: 'long'},
    bottom: {type: 'pants', c1: '#33384a', c2: '#232736'}, shoes: '#2f241c', acc: ['watch'],
  },
  kamal: {
      id: 'kamal', skin: skinC, hair: '#4d4a46', hairStyle: 'side', facial: 'moustache', age: 2, female: false, height: 0.98, build: 1.12,
    outfit: {type: 'shirt', c1: '#f2f0e8', c2: '#2f4d7a', c3: '#2f4d7a', sleeve: 'long'},
    bottom: {type: 'pants', c1: '#31384a', c2: '#232838'}, shoes: '#2a1d15', acc: ['glasses', 'watch'],
  },
  kashem: {
      id: 'kashem', skin: ['#c08a58', '#9e6b3e', '#daa878'], hair: '#ece8de', hairStyle: 'topi', facial: 'whiteBeard', age: 2, female: false, height: 0.95, build: 0.98,
    outfit: {type: 'panjabi', c1: '#f2ecdd', c2: '#d4463a', c3: '#ffffff', sleeve: 'long'},
    bottom: {type: 'pants', c1: '#e8e2d0', c2: '#c9c0a8'}, shoes: '#5a3f2a', acc: ['glasses', 'gamcha', 'beads'],
  },
};

export type PropKey = 'phone' | 'bag' | 'chai' | 'notebook' | 'money' | 'tray';
export const FLAG_PROP: Record<string, PropKey> = {p: 'phone', b: 'bag', c: 'chai', n: 'notebook', m: 'money'};
