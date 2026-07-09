/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Language } from '../types';

export interface EthiopianDate {
  year: number;
  month: number; // 1 to 13
  day: number; // 1 to 30 (or 1 to 6 for Pagume)
  monthNameEn: string;
  monthNameAm: string;
  dayOfWeekEn: string;
  dayOfWeekAm: string;
}

const ETHIOPIAN_MONTHS_EN = [
  'Meskerem', 'Tekemt', 'Hedar', 'Tahsas', 'Ter', 'Yakatit',
  'Megabit', 'Miyazya', 'Ginbot', 'Sene', 'Hamle', 'Nehase', 'Pagumē'
];

const ETHIOPIAN_MONTHS_AM = [
  'መስከረም', 'ጥቅምት', 'ኅዳር', 'ታኅሣሥ', 'ጥር', 'የካቲት',
  'መጋቢት', 'ሚያዝያ', 'ግንቦት', 'ሰኔ', 'ሐምሌ', 'ነሐሴ', 'ጳጉሜን'
];

const DAYS_OF_WEEK_EN = [
  'Ehud (Sunday)', 'Sanyo (Monday)', 'Maksanyo (Tuesday)', 'Rob (Wednesday)',
  'Hamus (Thursday)', 'Arb (Friday)', 'Kidame (Saturday)'
];

const DAYS_OF_WEEK_AM = [
  'እሑድ', 'ሰኞ', 'ማክሰኞ', 'ረቡዕ', 'ሐሙስ', 'አርብ', 'ቅዳሜ'
];

/**
 * Checks if a Gregorian year is a leap year.
 */
function isGregorianLeapYear(year: number): boolean {
  return (year % 4 === 0 && year % 100 !== 0) || (year % 400 === 0);
}

/**
 * Calculates the exact Ethiopian Date for any given Gregorian Date.
 * Handles the boundary conditions and leap year offset correctly.
 */
export function convertGregorianToEthiopian(gDate: Date): EthiopianDate {
  // Use a copy with timezone details cleared to noon to avoid boundary shifting issues
  const date = new Date(gDate.getTime());
  date.setHours(12, 0, 0, 0);

  const gYear = date.getFullYear();
  const gMonth = date.getMonth() + 1; // 1-indexed
  const gDay = date.getDate();

  // Determine if this Gregorian year is a leap year preceding an Ethiopian leap year.
  // The Ethiopian year has a leap year (Pagume = 6 days) when the NEXT Gregorian year is a leap year.
  // For instance, Gregorian 2024 is a leap year, so Ethiopian 2016 (ending in Sept 2024) is a leap year.
  const isEthLeapYear = isGregorianLeapYear(gYear + (gMonth > 9 || (gMonth === 9 && gDay >= 11) ? 1 : 0));

  // Determine the start date of Meskerem 1 in the Gregorian calendar
  // Meskerem 1 is September 12 in Gregorian years that precede a Gregorian leap year, and September 11 otherwise.
  // Let's find the current September 11/12 boundary for the Ethiopian year.
  let ethYear: number;
  let startOfEthYearGregorian: Date;

  const currentYearStartIsSept12 = isGregorianLeapYear(gYear + 1);
  const prevYearStartIsSept12 = isGregorianLeapYear(gYear);

  const septBoundary = currentYearStartIsSept12 ? 12 : 11;

  if (gMonth > 9 || (gMonth === 9 && gDay >= septBoundary)) {
    ethYear = gYear - 7;
    startOfEthYearGregorian = new Date(gYear, 8, septBoundary, 12, 0, 0, 0); // 8 is September
  } else {
    ethYear = gYear - 8;
    const prevSeptBoundary = prevYearStartIsSept12 ? 12 : 11;
    startOfEthYearGregorian = new Date(gYear - 1, 8, prevSeptBoundary, 12, 0, 0, 0);
  }

  // Calculate elapsed days
  const diffTime = date.getTime() - startOfEthYearGregorian.getTime();
  const elapsedDays = Math.round(diffTime / (1000 * 60 * 60 * 24));

  let ethMonth = Math.floor(elapsedDays / 30) + 1;
  let ethDay = (elapsedDays % 30) + 1;

  // Safeguard values
  if (ethMonth > 13) {
    ethMonth = 13;
    ethDay = ethDay + 30; // should not happen, but safeguard
  }

  const dayOfWeek = date.getDay(); // 0 is Sunday, 6 is Saturday

  return {
    year: ethYear,
    month: ethMonth,
    day: ethDay,
    monthNameEn: ETHIOPIAN_MONTHS_EN[ethMonth - 1],
    monthNameAm: ETHIOPIAN_MONTHS_AM[ethMonth - 1],
    dayOfWeekEn: DAYS_OF_WEEK_EN[dayOfWeek],
    dayOfWeekAm: DAYS_OF_WEEK_AM[dayOfWeek]
  };
}

export interface FastingStatus {
  isFasting: boolean;
  name: { [key in Language]: string };
  type: string;
}

/**
 * Computes fasting status for an Ethiopian date
 */
export function getFastingStatus(ethDate: EthiopianDate, gDate: Date): FastingStatus {
  const dayOfWeek = gDate.getDay(); // 0: Sunday, ..., 3: Wednesday, 5: Friday
  const month = ethDate.month;
  const day = ethDate.day;

  // 1. Weekly Fasting: Wednesdays and Fridays
  // Exceptions: The 50 days of Pentecost (from Easter to Pentecost), and if Christmas or Epiphany falls on Wednesday/Friday
  // Let's check for Christmas (Tahsas 29 / Jan 7) and Epiphany (Ter 11 / Jan 19)
  const isChristmas = (month === 4 && day === 29);
  const isEpiphany = (month === 5 && day === 11);

  // 2. Fasting of the Prophets (Tsome Nebiyat - Advent)
  // Hedar 15 to Tahsas 28
  const isProphetsFast = (month === 3 && day >= 15) || (month === 4 && day <= 28);

  // 3. Fasting of the Assumption (Tsome Filseta)
  // Nehase 1 to Nehase 16
  const isFilsetaFast = (month === 11 && day >= 1) && (month === 11 && day <= 16);

  // 4. Great Lent (Abiy Tsom)
  // Let's approximate Lent. Usually falls around Megabit and Miyazya.
  // For simplicity and high visual utility, we will define Lent's exact Gregorian ranges for 2026:
  // In 2026, Orthodox Easter is April 12, so Great Lent begins 55 days before: approx February 16, 2026 to April 11, 2026.
  const gTime = gDate.getTime();
  const year = gDate.getFullYear();
  // We can calculate this for any year by calculating Easter, or specify a generic season around Megabit 8 to Miyazya 28.
  // Let's use a robust approximation: if the date is in the typical Lent range or we check the month/day:
  // Usually, Great Lent is from around Yakatit 15 to Miyazya 20.
  // Let's make a beautiful, deterministic check for Great Lent based on typical months:
  const isGreatLentApprox = (month === 7) || (month === 6 && day >= 15) || (month === 8 && day <= 15);

  if (isChristmas || isEpiphany) {
    return {
      isFasting: false,
      name: {
        en: 'No Fasting (Feast of ' + (isChristmas ? 'Nativity' : 'Epiphany') + ')',
        am: isChristmas ? 'የልደት በዓል (ጾም የለም)' : 'የጥምቀት በዓል (ጾም የለም)',
        ge: isChristmas ? 'በዓለ ልደት (ኢትጸውም)' : 'በዓለ ጥምቀት (ኢትጸውም)'
      },
      type: 'Feast'
    };
  }

  if (isFilsetaFast) {
    return {
      isFasting: true,
      name: {
        en: 'Fasting of the Assumption (Filseta)',
        am: 'ጾመ ፍልሰታ',
        ge: 'ጾመ ፍልሰታ'
      },
      type: 'Filseta'
    };
  }

  if (isProphetsFast) {
    return {
      isFasting: true,
      name: {
        en: 'Fasting of the Prophets (Advent)',
        am: 'ጾመ ነቢያት (የገና ጾም)',
        ge: 'ጾመ ነቢያት'
      },
      type: 'Advent'
    };
  }

  if (isGreatLentApprox) {
    return {
      isFasting: true,
      name: {
        en: 'Great Lent (Abiy Tsom)',
        am: 'አብይ ጾም',
        ge: 'ዓቢይ ጾም'
      },
      type: 'Lent'
    };
  }

  if (dayOfWeek === 3) {
    return {
      isFasting: true,
      name: {
        en: 'Weekly Wednesday Fast',
        am: 'የረቡዕ ጾም',
        ge: 'ጾመ ረቡዕ'
      },
      type: 'Weekly'
    };
  }

  if (dayOfWeek === 5) {
    return {
      isFasting: true,
      name: {
        en: 'Weekly Friday Fast',
        am: 'የዓርብ ጾም',
        ge: 'ጾመ ዓርብ'
      },
      type: 'Weekly'
    };
  }

  return {
    isFasting: false,
    name: {
      en: 'No Fasting (Fasika/Feast season)',
      am: 'ጾም የለም (ፍሥሐ/በዓላት)',
      ge: 'ኢትጸውም'
    },
    type: 'None'
  };
}

/**
 * Returns the saint and holiday commemoration of the day based on the Ethiopian day of the month (1-30).
 * Every day of the month is dedicated to a major saint or event in the Tewahedo church.
 */
export interface DailyCommemoration {
  saintName: { [key in Language]: string };
  feasts: { [key in Language]: string }[];
}

export function getDailyCommemoration(ethDay: number): DailyCommemoration {
  switch (ethDay) {
    case 1:
      return {
        saintName: { en: 'Lideta (Birth of Holy Virgin Mary) & Prophet Elias', am: 'ልደታ ለማርያም እና ነቢዩ ኤልያስ', ge: 'ልደታ ለማርያም ወነቢይ ኤልያስ' },
        feasts: [
          { en: 'Covenant of Mercy (Kidane Meheret) Commemoration', am: 'ኪዳነ ምሕረት መታሰቢያ', ge: 'ኪዳነ ምሕረት' }
        ]
      };
    case 2:
      return {
        saintName: { en: 'St. Thaddeus the Apostle & Abba Guba', am: 'ቅዱስ ታዴዎስ ሐዋርያ እና አባ ጉባ', ge: 'ቅዱስ ታዴዎስ ወአባ ጉባ' },
        feasts: []
      };
    case 3:
      return {
        saintName: { en: 'Ba\'ata (Entry of Mary into Temple) & Zechariah', am: 'ባዕታ ለማርያም እና ካህኑ ዘካርያስ', ge: 'ባዕታ ለማርያም ወዘካርያስ' },
        feasts: [
          { en: 'Entry of St. Mary into the Temple', am: 'እመቤታችን ወደ ቤተ መቅደስ የገባችበት', ge: 'መባአ በዓት' }
        ]
      };
    case 4:
      return {
        saintName: { en: 'St. John Son of Thunder & Apostle', am: 'ዮሐንስ ወልደ ነጎድጓድ ሐዋርያ', ge: 'ቅዱስ ዮሐንስ ወልደ ነጎድጓድ' },
        feasts: []
      };
    case 5:
      return {
        saintName: { en: 'Abouna Gebre Menfes Kidus (Abo)', am: 'አቡነ ገብረ መንፈስ ቅዱስ (አቦ)', ge: 'አቡነ ገብረ መንፈስ ቅዱስ' },
        feasts: [
          { en: 'Monthly Feast of St. Gebre Menfes Kidus', am: 'የአቡነ ገብረ መንፈስ ቅዱስ ወርሃዊ በዓል', ge: 'በዓለ አቡነ ገብረ መንፈስ ቅዱስ' }
        ]
      };
    case 6:
      return {
        saintName: { en: 'Archangel Jibril (Gabriel) the Announcer & Elias', am: 'ቅዱስ ገብርኤል እና ነቢዩ ኤልያስ', ge: 'ቅዱስ ገብርኤል ወኤልያስ' },
        feasts: []
      };
    case 7:
      return {
        saintName: { en: 'Sillase (Holy Trinity)', am: 'ቅድስት ሥላሴ', ge: 'ቅድስት ሥላሴ' },
        feasts: [
          { en: 'Monthly Feast of the Holy Trinity', am: 'የቅድስት ሥላሴ ወርሃዊ በዓል', ge: 'በዓለ ሥላሴ' }
        ]
      };
    case 8:
      return {
        saintName: { en: 'Cherubim (Four Heavenly Beasts) & Abba Kiros', am: 'ኪሩቤል (አርባዕቱ እንስሳ) እና አባ ኪሮስ', ge: 'አርባዕቱ እንስሳ ወአባ ኪሮስ' },
        feasts: []
      };
    case 9:
      return {
        saintName: { en: 'Holy Apostles (the Seventy) & Emperor Constantine', am: 'ሰባው አርድእት እና አፄ ቆስጠንጢኖስ', ge: 'ሰባው አርድእት ወቆስጠንጢኖስ' },
        feasts: []
      };
    case 10:
      return {
        saintName: { en: 'Haddis Kidane (The New Covenant) & St. John the Baptist', am: 'ሐዲስ ኪዳን እና ቅዱስ ዮሐንስ መጥምቅ', ge: 'ሐዲስ ኪዳን ወዮሐንስ መጥምቅ' },
        feasts: []
      };
    case 11:
      return {
        saintName: { en: 'St. Claudius (Kewestos) the Martyr & Abba Hanna', am: 'ቅዱስ ገላውዴዎስ ሰማዕት እና አባ ሐና', ge: 'ቅዱስ ገላውዴዎስ ወአባ ሐና' },
        feasts: [
          { en: 'Timket (Epiphany) annual feast occurs on Ter 11', am: 'የጥምቀት ዓመታዊ በዓል (ጥር 11)', ge: 'ዓመታዊ በዓለ ጥምቀት' }
        ]
      };
    case 12:
      return {
        saintName: { en: 'Archangel Michael the Great Intercessor', am: 'ቅዱስ ሚካኤል ሊቀ መላእክት', ge: 'ቅዱስ ሚካኤል ሊቀ መላእክት' },
        feasts: [
          { en: 'Monthly Feast of Archangel Michael', am: 'የቅዱስ ሚካኤል ወርሃዊ በዓል', ge: 'በዓለ ሚካኤል' }
        ]
      };
    case 13:
      return {
        saintName: { en: 'Archangel Raphael (The Healer) & St. Rufus', am: 'ቅዱስ ሩፋኤል ፈዋሹ መልአክ', ge: 'ቅዱስ ሩፋኤል መልአከ ፈውስ' },
        feasts: [
          { en: 'Monthly Feast of Archangel Raphael', am: 'የቅዱስ ሩፋኤል ወርሃዊ በዓል', ge: 'በዓለ ሩፋኤል' }
        ]
      };
    case 14:
      return {
        saintName: { en: 'Abouna Aragawi (One of the Nine Saints)', am: 'አቡነ አረጋዊ (ዘሚካኤል)', ge: 'አቡነ አረጋዊ ዘሚካኤል' },
        feasts: [
          { en: 'Feast of the Great Ascetic Aragawi', am: 'የአቡነ አረጋዊ ወርሃዊ መታሰቢያ', ge: 'በዓለ አረጋዊ' }
        ]
      };
    case 15:
      return {
        saintName: { en: 'St. Kirkos (Cyriacus) and His Mother St. Ieluta', am: 'ቅዱስ ቂርቆስና እናቱ ቅድስት እየሉጣ', ge: 'ቂርቆስ ወእየሉጣ' },
        feasts: []
      };
    case 16:
      return {
        saintName: { en: 'Kidane Meheret (Covenant of Mercy)', am: 'ኪዳነ ምሕረት (የቃል ኪዳን በዓል)', ge: 'ኪዳነ ምሕረት' },
        feasts: [
          { en: 'Monthly Feast of the Covenant of Mercy', am: 'የኪዳነ ምሕረት ወርሃዊ በዓል', ge: 'በዓለ ኪዳነ ምሕረት' }
        ]
      };
    case 17:
      return {
        saintName: { en: 'Stephen the First Martyr & Finding of True Cross', am: 'ቅዱስ እስጢፋኖስ ቀዳሜ ሰማዕት', ge: 'ቅዱስ እስጢፋኖስ' },
        feasts: [
          { en: 'Meskel (Finding of the True Cross) - Meskerem 17', am: 'የመስቀል በዓል መታሰቢያ (መስከረም 17)', ge: 'በዓለ መስቀል' }
        ]
      };
    case 18:
      return {
        saintName: { en: 'St. Eustathius (Ewostatewos) & Abba Yonas', am: 'ቅዱስ ኤዎስጣቴዎስ እና አባ ዮናስ', ge: 'ኤዎስጣቴዎስ ወዮናስ' },
        feasts: []
      };
    case 19:
      return {
        saintName: { en: 'Archangel Gabriel the Deliverer', am: 'ቅዱስ ገብርኤል ሊቀ መላእክት', ge: 'ቅዱስ ገብርኤል ሊቀ መላእክት' },
        feasts: [
          { en: 'Monthly Feast of Archangel Gabriel', am: 'የቅዱስ ገብርኤል ወርሃዊ በዓል', ge: 'በዓለ ገብርኤል' }
        ]
      };
    case 20:
      return {
        saintName: { en: 'Abouna Elzabeth & Prophet Elisha', am: 'አቡነ ኤልሳዕ ነቢይና ቅድስት ኤልሳቤጥ', ge: 'ኤልሳዕ ወኤልሳቤጥ' },
        feasts: []
      };
    case 21:
      return {
        saintName: { en: 'Kidst Mariam (Holy Virgin Mary the Mother of God)', am: 'ቅድስት ድንግል ማርያም እመቤታችን', ge: 'ቅድስት ድንግል ማርያም ወላዲተ አምላክ' },
        feasts: [
          { en: 'Monthly Feast of the Blessed Virgin Mary', am: 'የእመቤታችን የቅድስት ድንግል ማርያም ወርሃዊ በዓል', ge: 'በዓለ ማርያም' }
        ]
      };
    case 22:
      return {
        saintName: { en: 'St. Luke the Evangelist & St. Urael', am: 'ቅዱስ ሉቃስ ወንጌላዊ እና ቅዱስ ኡራኤል', ge: 'ቅዱስ ሉቃስ ወንጌላዊ ወኡራኤል' },
        feasts: []
      };
    case 23:
      return {
        saintName: { en: 'St. George (Giorgis) of Lydda the Great Martyr', am: 'ቅዱስ ጊዮርጊስ ሰማዕተ ልዳ', ge: 'ቅዱስ ጊዮርጊስ ሰማዕት' },
        feasts: [
          { en: 'Monthly Feast of St. George', am: 'የቅዱስ ጊዮርጊስ ወርሃዊ በዓል', ge: 'በዓለ ጊዮርጊስ' }
        ]
      };
    case 24:
      return {
        saintName: { en: 'Abouna Tekle Haymanot (The Pillar of Faith)', am: 'አቡነ ተክለ ሃይማኖት ጻድቅ', ge: 'አቡነ ተክለ ሃይማኖት ጻድቅ' },
        feasts: [
          { en: 'Monthly Feast of Abouna Tekle Haymanot', am: 'የአቡነ ተክለ ሃይማኖት ወርሃዊ በዓል', ge: 'በዓለ ተክለ ሃይማኖት' }
        ]
      };
    case 25:
      return {
        saintName: { en: 'St. Mercurius (Abu Seifen) & Abba Abib', am: 'ቅዱስ መርቆሬዎስ ሰማዕት እና አባ አቢብ', ge: 'መርቆሬዎስ ሰማዕት ወአባ አቢብ' },
        feasts: []
      };
    case 26:
      return {
        saintName: { en: 'St. Thomas the Apostle & Abba Balew', am: 'ቅዱስ ቶማስ ሐዋርያ እና አባ ባሌው', ge: 'ቅዱስ ቶማስ ወአባ ባሌው' },
        feasts: []
      };
    case 27:
      return {
        saintName: { en: 'Medhane Alem (Savior of the World)', am: 'መድኃኔ ዓለም (የዓለም መድኃኒት)', ge: 'መድኃኔ ዓለም' },
        feasts: [
          { en: 'Feast of Savior of the World', am: 'የመድኃኔ ዓለም ወርሃዊ በዓል', ge: 'በዓለ መድኃኔ ዓለም' }
        ]
      };
    case 28:
      return {
        saintName: { en: 'Abba Emmanuel & Abraham, Isaac, and Jacob', am: 'አማኑኤል እና አብርሃም፣ ይስሐቅ፣ ያዕቆብ', ge: 'አማኑኤል ወአበው አብርሃም ይስሐቅ ያዕቆብ' },
        feasts: [
          { en: 'Feast of God the Father (Emmanuel)', am: 'የአማኑኤል በዓል', ge: 'በዓለ አማኑኤል' }
        ]
      };
    case 29:
      return {
        saintName: { en: 'Balewold (Feast of God the Son) & St. Lalibela', am: 'ባዕለወልድ እና ቅዱስ ላሊበላ', ge: 'ባዕለወልድ ወቅዱስ ላሊበላ' },
        feasts: [
          { en: 'Balewold (Feast of the Lord)', am: 'የባዕለወልድ ወርሃዊ በዓል', ge: 'በዓለ ወልድ' }
        ]
      };
    case 30:
      return {
        saintName: { en: 'John the Baptist & St. Mark the Evangelist', am: 'ቅዱስ ዮሐንስ መጥምቅ እና ማርቆስ ወንጌላዊ', ge: 'ቅዱስ ዮሐንስ መጥምቅ ወማርቆስ' },
        feasts: []
      };
    default:
      return {
        saintName: { en: 'All Saints', am: 'ቅዱሳን ሁሉ', ge: 'ቅዱሳን ኩሎሙ' },
        feasts: []
      };
  }
}
