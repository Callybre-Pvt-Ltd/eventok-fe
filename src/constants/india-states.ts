/**
 * Every state and union territory, with the PIN code prefixes used only there.
 * Prefixes shared by two states (such as 605) are left out, so nothing is guessed.
 * Based on GeoNames data, credited in public/third-party-notices.txt.
 */
export const INDIA_STATES: Record<string, string> = {
  'Andaman and Nicobar Islands': '744',
  'Andhra Pradesh': '51 52 53',
  'Arunachal Pradesh': '790 791 792',
  Assam: '78',
  Bihar: '80 811 812 813 821 823 824 84 85',
  Chandigarh: '',
  Chhattisgarh: '49',
  'Dadra and Nagar Haveli and Daman and Diu': '',
  Delhi: '11',
  Goa: '403',
  Gujarat: '36 37 38 390 391 392 393 394 395',
  Haryana: '12 13',
  'Himachal Pradesh': '17',
  'Jammu and Kashmir': '18 190 191 192 193',
  Jharkhand: '814 815 816 822 825 826 827 828 829 83',
  Karnataka: '56 57 58 59',
  Kerala: '67 68 69',
  Ladakh: '194',
  Lakshadweep: '68255',
  'Madhya Pradesh': '45 46 47 48',
  Maharashtra: '400 401 402 41 42 43 44',
  Manipur: '795',
  Meghalaya: '793 794',
  Mizoram: '796',
  Nagaland: '797 798',
  Odisha: '75 76 77',
  Puducherry: '',
  Punjab: '14 15',
  Rajasthan: '30 31 32 33 34',
  Sikkim: '737',
  'Tamil Nadu': '600 601 602 603 604 606 607 608 61 62 63 64',
  Telangana: '50',
  Tripura: '799',
  'Uttar Pradesh': '20 21 22 23 241 242 243 245 25 261 27 28',
  Uttarakhand: '248 249 263',
  'West Bengal': '70 71 72 731 732 733 734 735 736 741 742 743',
};

export const STATE_NAMES = Object.keys(INDIA_STATES);
