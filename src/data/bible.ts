/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ScriptureReading } from '../types';

export const BIBLE_READINGS: ScriptureReading[] = [
  {
    id: 'psalm-23',
    category: 'Psalms',
    reference: {
      en: 'Psalm 23 (Mezmur 22 - Dawit)',
      am: 'መዝሙር ፳፪ (መዝሙረ ዳዊት)',
      ge: 'መዝሙረ ዳዊት ፳፪'
    },
    text: {
      en: `1 The Lord is my shepherd; I shall not want.\n2 He makes me to lie down in green pastures; He leads me beside the still waters.\n3 He restores my soul; He leads me in the paths of righteousness for His name's sake.\n4 Yea, though I walk through the valley of the shadow of death, I will fear no evil; for You are with me; Your rod and Your staff, they comfort me.\n5 You prepare a table before me in the presence of my enemies; You anoint my head with oil; my cup runs over.\n6 Surely goodness and mercy shall follow me all the days of my life; and I will dwell in the house of the Lord forever.`,
      am: `፩ እግዚአብሔር እረኛዬ ነው፥ የሚያሳጣኝም የለም።\n፪ በለመለመ መስክ ያሳድረኛል፤ በዕረፍት ውኃ ዘንድ ይመራኛል።\n፫ ነፍሴን መለሳት፥ ስለ ስሙም በጽድቅ መንገድ መራኝ።\n፬ በሞት ጥላ መካከል እንኳ ብሄድ፥ አንተ ከእኔ ጋር ነህና ክፉን አልፈራም፤ በትርህና ምርኩዝህ እነሱ ያጽናኑኛል።\n፭ በጠላቶቼ ፊት ጠረጴዛን አዘጋጀህልኝ፤ ራሴን በዘይት ቀባኸው፥ ጽዋዬም የተረፈ ነው።\n፮ ቸርነትህና ምሕረትህ በሕይወቴ ዘመን ሁሉ ይከተሉኛል፥ በእግዚአብሔርም ቤት ለዘላለም እኖራለሁ።`,
      ge: `፩ እግዚአብሔር ይሬዕየኒ ወአልቦ ዘየኃጥአኒ።\n፪ ውስተ መካነ ረዓይ ህየ አዕረፈኒ፤ ወበማየ ዕረፍት ሐወጸኒ።\n፫ ነፍስየ ገብረ ወአውፅአኒ፤ ፍኖተ ጽድቅ በእንተ ስሙ።\n፬ ለእመኒ ሖርኩ ማዕከለ ጽላሎተ ሞት ኢይፈርህ እኩየ እስመ አንተ ምስሌየ ውእቱ፤ በትረከ ወምርኩዝከ እማንቱ ያስተፌሥሐኒ።\n፭ አደሎከ ቅድሜየ ማዕደ፤ አንፃረ እሊሁ ይሣቅዩኒ። ወቀባዕከ በቅብዕ ርእስየ፤ ወጽዋዕከኒ ይረውየኒ ከመ አሐቲ።\n፮ ወሣህልከ ይረድአኒ በኩሉ መዋዕለ ሕይወትየ፤ ከመ እንበር ውስተ ቤተ እግዚአብሔር ለነዋኅ መዋዕል።`
    }
  },
  {
    id: 'john-1',
    category: 'New Testament',
    reference: {
      en: 'John 1:1-5 (Yohannes)',
      am: 'ዮሐንስ ወንጌል ፩:፩-፭',
      ge: 'ወንጌለ ዮሐንስ ፩:፩-፭'
    },
    text: {
      en: `1 In the beginning was the Word, and the Word was with God, and the Word was God.\n2 He was in the beginning with God.\n3 All things were made through Him, and without Him nothing was made that was made.\n4 In Him was life, and the life was the light of men.\n5 And the light shines in the darkness, and the darkness did not comprehend it.`,
      am: `፩ በመጀመሪያው ቃል ነበረ፥ ቃልም በእግዚአብሔር ዘንድ ነበረ፥ ቃልም እግዚአብሔር ነበረ።\n፪ ይህ በመጀመሪያው በእግዚአብሔር ዘንድ ነበረ።\n፫ ሁሉ በእርሱ ሆነ፥ ከሆነውም አንዳች ስንኳ ያለ እርሱ አልሆነም።\n፬ በእርሱ ሕይወት ነበረች፥ ሕይወትም የሰው ብርሃን ነበረች።\n፭ ብርሃንም በጨለማ ይበራል፥ ጨለማውም አላሸነፈውም።`,
      ge: `፩ በቀዳሚሁ ህሎ ቃል፤ ወውእቱ ቃል ኀበ እግዚአብሔር ውእቱ። ወእግዚአብሔር ውእቱ ቃል፤\n፪ ወዝ ውእቱ በቀዳሚሁ ኀበ እግዚአብሔር።\n፫ ኩሉ ቦቱ ኮነ ወዘእንበሌሁሰ አልቦ ዘኮነ፤ ወኢምንትኒ ዘኮነ፤\n፬ ዘኮነ ሕይወት ውእቱ በውስተ ዝክቱ፤ ወሕይወትሰ ብርሃኖሙ ውእቱ ለሰብእ።\n፭ ወብርሃንኒ ውስተ ጽልመት ያበርህ ወጽልመትሰ ኢየአምሮ።`
    }
  },
  {
    id: 'genesis-1',
    category: 'Old Testament',
    reference: {
      en: 'Genesis 1:1-5 (Zefetret)',
      am: 'ኦሪት ዘፍጥረት ፩:፩-፭',
      ge: 'ኦሪት ዘፍጥረት ፩:፩-፭'
    },
    text: {
      en: `1 In the beginning God created the heavens and the earth.\n2 The earth was without form, and void; and darkness was on the face of the deep. And the Spirit of God was hovering over the face of the waters.\n3 Then God said, "Let there be light"; and there was light.\n4 And God saw the light, that it was good; and God divided the light from the darkness.\n5 God called the light Day, and the darkness He called Night. So the evening and the morning were the first day.`,
      am: `፩ በመጀመሪያ እግዚአብሔር ሰማይንና ምድርን ፈጠረ።\n፪ ምድርም ባዶ ነበረች፥ አንዳችም አልነበረባትም፤ ጨለማም በጥልቁ ላይ ነበረ፥ የእግዚአብሔርም መንፈስ በውኃ ላይ ሰፍፎ ነበረ።\n፫ እግዚአብሔርም፡— ብርሃን ይሁን አለ፤ ብርሃንም ሆነ።\n፬ እግዚአብሔርም ብርሃኑ መልካም እንደ ሆነ አየ፥ እግዚአብሔርም ብርሃኑንና ጨለማውን ለየ።\n፭ እግዚአብሔርም ብርሃኑን ቀን ብሎ ጠራው፥ ጨለማውንም ሌሊት አለው። ማታም ሆነ ጠዋትም ሆነ፥ አንደኛ ቀን።`,
      ge: `፩ በቀዳሚ ገብረ እግዚአብሔር ሰማየ ወምድረ።\n፪ ወምድርሰ ኢያስተርኢት ወኢተደለወት፤ ወጽልመት ህሎ ዲበ ቀላይ ወመንፈሰ እግዚአብሔር ይጼልል ዲበ ማይ።\n፫ ወይቤ እግዚአብሔር ለይኩን ብርሃን ወኮነ ብርሃን።\n፬ ወርእየ እግዚአብሔር ለብርሃን ከመ ሠናይ ውእቱ ወፈለጠ እግዚአብሔር ማዕከለ ብርሃን ወማዕከለ ጽልመት።\n፭ ወሰመዮ እግዚአብሔር ለብርሃን ዕለተ፤ ወለጽልመትሰ ሰመዮ ሌሊተ፤ ወኮነ ሰርክ ወኮነ ጽባሕ ዕለተ አሐደ።`
    }
  },
  {
    id: 'matthew-5',
    category: 'Gospel',
    reference: {
      en: 'Matthew 5:3-10 (Beatitudes - Matewos)',
      am: 'ማቴዎስ ወንጌል ፭:፫-፲ (ብፁዓን)',
      ge: 'ወንጌለ ማቴዎስ ፭:፫-፲'
    },
    text: {
      en: `3 Blessed are the poor in spirit, for theirs is the kingdom of heaven.\n4 Blessed are those who mourn, for they shall be comforted.\n5 Blessed are the meek, for they shall inherit the earth.\n6 Blessed are those who hunger and thirst for righteousness, for they shall be filled.\n7 Blessed are the merciful, for they shall obtain mercy.\n8 Blessed are the pure in heart, for they shall see God.\n9 Blessed are the peacemakers, for they shall be called sons of God.\n10 Blessed are those who are persecuted for righteousness' sake, for theirs is the kingdom of heaven.`,
      am: `፫ በመንፈስ ድሆች የሆኑ ብፁዓን ናቸው፥ መንግሥተ ሰማያት የእነርሱ ናትና።\n፬ የሚያዝኑ ብፁዓን ናቸው፥ መጽናናትን ያገኛሉና።\n፭ የዋሆች ብፁዓን ናቸው፥ ምድርን ይወርሳሉና።\n፮ ጽድቅን የሚራቡና የሚጠሙ ብፁዓን ናቸው፥ ይጠግባሉና።\n፯ የሚምሩ ብፁዓን ናቸው፥ ይማራሉና።\n፮ ልባቸው ንጹሕ የሆነ ብፁዓን ናቸው፥ እግዚአብሔርን ያዩታልና።\n፱ የሚያስተረቁ ብፁዓን ናቸው፥ የእግዚአብሔር ልጆች ይባላሉና።\n፲ ስለ ጽድቅ የሚሰደዱ ብፁዓን ናቸው፥ መንግሥተ ሰማያት የእነርሱ ናትና።`,
      ge: `፫ ብፁዓን ነዳያነ መንፈስ፤ እስመ ሎሙ ይእቲ መንግሥተ ሰማያት።\n፬ ብፁዓን እለ ይበክዩ፤ እስመ እማንቱ ይትናዘዙ።\n፭ ብፁዓን የዋሃን፤ እስመ እማንቱ ይወርሳ ለምድር።\n፮ ብፁዓን እለ ይረኅቡ ወይጸምኡ በእንተ ጽድቅ፤ እስመ እማንቱ ይጸግቡ።\n፯ ብፁዓን መሐርያን፤ እስመ ሎሙኒ ይምሕርዎሙ።\n፰ ብፁዓን ንጹሐነ ልብ፤ እስመ እማንቱ ይሬእይዎ ለእግዚአብሔር።\n፱ ብፁዓን ገበርተ ሰላም፤ እስመ እማንቱ ውሉደ እግዚአብሔር ይሰመዩ።\n፲ ብፁዓን እለ ይሰደዱ በእንተ ጽድቅ፤ እስመ ሎሙ ይእቲ መንግሥተ ሰማያት።`
    }
  }
];
export const INSPIRATIONAL_QUOTES = [
  {
    text: {
      en: 'In doing spiritual work, do not rely on your own strength, but on the grace of God which is given in abundance to the humble.',
      am: 'በመንፈሳዊ ሥራህ ሁሉ በራስህ ጉልበት አትታመን፥ ነገር ግን ለትሑታን አትርፎ በሚሰጠው በእግዚአብሔር ጸጋ ታመን።',
      ge: 'ኢትትአመን በኃይለ ርእስከ፤ አላ በጸጋሁ ለእግዚአብሔር።'
    },
    author: {
      en: 'Saint John Chrysostom',
      am: 'ቅዱስ ዮሐንስ አፈወርቅ',
      ge: 'ቅዱስ ዮሐንስ አፈወርቅ'
    }
  },
  {
    text: {
      en: 'Prayer is the fortress of the faithful, the shield of the weak, and the light of those who walk in darkness. Never abandon your hours of prayer.',
      am: 'ጸሎት የእምነት አጥር፣ የደካሞች ጋሻና በጨለማ ለሚሄዱት ብርሃን ነው። የጸሎት ሰዓትህን ፈጽሞ አትተው።',
      ge: 'ጸሎት ውእቱ ሐፁረ ሃይማኖት ወዋህሊ ለደካማን።'
    },
    author: {
      en: 'Abouna Tekle Haymanot',
      am: 'አቡነ ተክለ ሃይማኖት',
      ge: 'አቡነ ተክለ ሃይማኖት'
    }
  },
  {
    text: {
      en: 'Let your tongue speak only what is good, and let your heart think only of God\'s love. Fasting is not just abstaining from food, but from anger, lying, and gossip.',
      am: 'አንደበትህ በጎ ነገርን ብቻ ይናገር፥ ልብህም የእግዚአብሔርን ፍቅር ብቻ ያስብ። ጾም ከመብል መከልከል ብቻ አይደለም፥ ከቁጣ፣ ከውሸትና ከሐሜትም ጭምር መራቅ ነው እንጂ።',
      ge: 'ጾምሰ ኢኮነ መከልከለ መብል ብቻ፤ አላ መከልከለ ኩሉ እኩይ ግብር።'
    },
    author: {
      en: 'Saint Basil the Great',
      am: 'ቅዱስ ባስልዮስ ታላቁ',
      ge: 'ቅዱስ ባስልዮስ ታላቁ'
    }
  }
];
