import { activeCycle } from './cycles';

export const pricingInfo = {
  cycleDuration: activeCycle.months.length,
  cycleMonths: activeCycle.period,
  cycleYear: activeCycle.year,
  commitment: 'Rejoindre le groupe',
  sessionDuration: '2h30',
  capacity: '4 à 9 participant·es par module',
  location: 'Dans un grand salon aménagé, à Toulouse',
};

export const price = {
  monthlyPrice: 25,
  cyclePrice: 25 * pricingInfo.cycleDuration,
};

export interface PaymentOption {
  id: string;
  label: string;
  description: string;
  installments: number;
  getAmount: (totalPrice: number) => number[];
}

export const paymentOptions: PaymentOption[] = [
  {
    id: 'full',
    label: 'Paiement en une fois',
    description: 'Paiement en une fois',
    installments: 1,
    getAmount: (total) => [total],
  },
  {
    id: 'two',
    label: 'Paiement en deux fois',
    description: '50% à l\'inscription, 50% à mi-cycle',
    installments: 2,
    getAmount: (total) => {
      const half = Math.round(total / 2);
      return [half, total - half];
    },
  },
  {
    id: 'three',
    label: 'Paiement en trois fois',
    description: '1/3 à l\'inscription, 1/3 à mi-cycle, 1/3 en fin de cycle',
    installments: 3,
    getAmount: (total) => {
      const third = Math.round(total / 3);
      return [third, third, total - (third * 2)];
    },
  },
];
