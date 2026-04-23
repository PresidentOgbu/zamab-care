/** Shared contact and location copy for Zamab Care */

export const HEAD_OFFICE_LINES = [
  "C4 Swords Enterprise Park",
  "Feltrim Road, Swords, Co. Dublin",
  "Dublin, Ireland",
] as const;

export const HEAD_OFFICE_SINGLE =
  "C4 Swords Enterprise Park, Feltrim Road, Swords, Co. Dublin, Dublin, Ireland";

export const LONGFIELD_LOCATION =
  "Carrickmacross, Co. Monaghan, Ireland";

export const REFERRALS_EMAIL = "referrals@zamabcare.com";

export const MAIN_PHONE_DISPLAY = "085 803 6779";
export const MAIN_PHONE_TEL = "+353858036779";

export type KeyContact = {
  id: string;
  name: string;
  role: string;
  email?: string;
};

export const KEY_CONTACTS: KeyContact[] = [
  {
    id: "queen-soyemi",
    name: "Queen Soyemi",
    role: "MD / CEO",
  },
  {
    id: "jacquie-cotter",
    name: "Jacquie Cotter",
    role: "Director of Services",
    email: "jacqui.cotter@zamabcare.com",
  },
  {
    id: "lucius-oriaifo",
    name: "Lucius Oriaifo",
    role: "Operations Manager",
    email: "lucius.oriaifo@zamabcare.com",
  },
  {
    id: "isabelle-danes",
    name: "Isabelle Danes",
    role: "HR",
  },
];
