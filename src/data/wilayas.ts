import { Wilaya } from '../types';

export const ALGERIAN_WILAYAS: Wilaya[] = [
  { code: "16", name: "Alger (Algiers)", shippingHome: 400, shippingDesk: 300 },
  { code: "09", name: "Blida", shippingHome: 500, shippingDesk: 350 },
  { code: "31", name: "Oran", shippingHome: 600, shippingDesk: 400 },
  { code: "25", name: "Constantine", shippingHome: 600, shippingDesk: 400 },
  { code: "19", name: "Sétif", shippingHome: 600, shippingDesk: 400 },
  { code: "15", name: "Tizi Ouzou", shippingHome: 550, shippingDesk: 350 },
  { code: "23", name: "Annaba", shippingHome: 650, shippingDesk: 450 },
  { code: "06", name: "Béjaïa", shippingHome: 600, shippingDesk: 400 },
  { code: "13", name: "Tlemcen", shippingHome: 700, shippingDesk: 450 },
  { code: "35", name: "Boumerdès", shippingHome: 500, shippingDesk: 350 },
  { code: "42", name: "Tipaza", shippingHome: 500, shippingDesk: 350 },
  { code: "02", name: "Chlef", shippingHome: 600, shippingDesk: 400 },
  { code: "05", name: "Batna", shippingHome: 650, shippingDesk: 400 },
  { code: "10", name: "Bouira", shippingHome: 550, shippingDesk: 350 },
  { code: "18", name: "Jijel", shippingHome: 650, shippingDesk: 450 },
  { code: "21", name: "Skikda", shippingHome: 650, shippingDesk: 450 },
  { code: "22", name: "Sidi Bel Abbès", shippingHome: 650, shippingDesk: 450 },
  { code: "27", name: "Mostaganem", shippingHome: 600, shippingDesk: 400 },
  { code: "28", name: "M'Sila", shippingHome: 650, shippingDesk: 450 },
  { code: "30", name: "Ouargla", shippingHome: 900, shippingDesk: 600 },
  { code: "39", name: "El Oued", shippingHome: 850, shippingDesk: 600 },
  { code: "47", name: "Ghardaïa", shippingHome: 900, shippingDesk: 600 },
  { code: "48", name: "Relizane", shippingHome: 650, shippingDesk: 450 }
];

export const getWilayaByCode = (code: string): Wilaya | undefined => {
  return ALGERIAN_WILAYAS.find(w => w.code === code);
};
