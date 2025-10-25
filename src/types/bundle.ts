// Bundle Types
export interface BundleOption {
  id: string;
  name: string;
  quantity: number;
  price: number;
  compareAt?: number;
  savings?: number;
  savingsPercentage?: number;
  popular?: boolean;
  description?: string;
}

export const bundleOptions: BundleOption[] = [
  {
    id: 'single',
    name: '1 Borcan',
    quantity: 1,
    price: 89,
    compareAt: 129,
    savings: 40,
    savingsPercentage: 31,
    description: '30 de porții - pentru o lună',
  },
  {
    id: 'double',
    name: '2 Borcane',
    quantity: 2,
    price: 159,
    compareAt: 258,
    savings: 99,
    savingsPercentage: 38,
    popular: true,
    description: '60 de porții - economisești 20 RON',
  },
  {
    id: 'triple',
    name: '3 Borcane',
    quantity: 3,
    price: 219,
    compareAt: 387,
    savings: 168,
    savingsPercentage: 43,
    description: '90 de porții - economisești 50 RON',
  },
  {
    id: 'family',
    name: '6 Borcane (Pachet Familie)',
    quantity: 6,
    price: 399,
    compareAt: 774,
    savings: 375,
    savingsPercentage: 48,
    description: '180 de porții - economisești 135 RON',
  },
];
