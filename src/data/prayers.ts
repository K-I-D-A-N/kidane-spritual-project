/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Prayer } from '../types';

export const PRAYERS: Prayer[] = [
  {
    id: 'morning',
    name: {
      en: 'Morning Prayer (Yenegat Tselot)',
      am: 'የነጋት ጸሎት (የጠዋት ጸሎት)',
      ge: 'ጸሎተ ነግህ'
    },
    time: '6:00 AM (12:00 Local)',
    hourDescription: 'The First Hour',
    theologicalSignificance: {
      en: 'We pray in the morning to thank God for raising us from the sleep of death and giving us a new day of life. It commemorates the creation of the world, Christ rising from the dead, and the appearance of the Lord to the disciples in the morning.',
      am: 'ሌሊቱን በሰላም አሳልፎ ለዚህ ብርሃነ ቀን ስላደረሰን እግዚአብሔርን እናመሰግናለን። በተጨማሪም ዓለም የተፈጠረበት፣ ጌታችን ሙታንን ድል አድርጎ የተነሳበትና ለደቀ መዛሙርቱ የተገለጠበት ሰዓት መታሰቢያ ነው።',
      ge: 'ኅሊናነ ይመልዕ ብርሃነ መለኮትከ፤ መሐረነ አምላክነ ወአድኅነነ፤ እስመ አንተ ውእቱ ተስፋነ።'
    },
    duration: '15 mins',
    text: {
      en: `In the Name of the Father, and of the Son, and of the Holy Spirit, One God. Amen.\n\nGlory be to the Father, glory be to the Son, glory be to the Holy Spirit, One God, who has loved us and called us to His everlasting Kingdom. Amen.\n\nHoly, Holy, Holy, Lord God of Hosts. Heaven and earth are full of the majesty of Your glory. We worship You, O Christ, with Your good Father and the Holy Spirit, for You came and saved us.\n\nOur Father who art in heaven, hallowed be Thy name. Thy kingdom come. Thy will be done, on earth as it is in heaven. Give us this day our daily bread, and forgive us our trespasses, as we forgive those who trespass against us. And lead us not into temptation, but deliver us from the evil one. For Thine is the kingdom, the power, and the glory, forever and ever. Amen.\n\nO Holy Virgin Mary, mother of God, through the intercession of the Archangel Gabriel, peace be unto you. You are virgin in mind, and virgin in body. Peace be unto you, O mother of the Savior. Blessed are you among women, and blessed is the fruit of your womb. Rejoice, O full of grace, the Lord is with you. Pray and intercede for us with your beloved Son, Jesus Christ, that He may forgive us our sins. Amen.`,
      am: `በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን።\n\nአምላካችን እግዚአብሔር ሆይ፥ በሰላም አሳድረህ ለዚህ ብርሃነ ቀን ስላደረስከን ክብር ምስጋና ይግባህ። ቅዱስ ሆይ፥ ቅዱስ ሆይ፥ ቅዱስ ሆይ፥ የሠራዊት ጌታ እግዚአብሔር፤ ሰማይና ምድር በክብርህ ምስጋና የመሉ ናቸው። ክርስቶስ ሆይ፤ ከቸር አባትህና ከማኅየዊ መንፈስ ቅዱስ ጋር እንሰግድልሃለን፤ መጥተህ አድነኸናልና።\n\nአባታችን ሆይ፤ በሰማያት የምትኖር፥ ስምህ ይቀደስ፤ መንግሥትህ ትምጣ፤ ፈቃድህ በሰማይ እንደሆነች እንዲሁ በምድር ትሁን። የዕለት እንጀራችንን ስጠን ዛሬ፤ በደላችንንም ይቅር በለን፥ እኛም የበደሉንን ይቅር እንደምንል። ወደ ፈተናም አታግባን፥ ከክፉ ሁሉ አድነን እንጂ፤ መንግሥት ያንተ ናትና ኃይል ክብርም ምስጋናም ለዘላለሙ አሜን።\n\nእመቤታችን ቅድስት ድንግል ማርያም ሆይ፤ በመልአኩ በቅዱስ ገብርኤል ሰላምታ ሰላም እንልሻለን። በሐሳብሽ ድንግል ነሽ፤ በሥጋሽም ድንግል ነሽ። የአሸናፊው የእግዚአብሔር እናት ሆይ፤ ሰላምታ ለአንቺ ይገባሻል። ከሴቶች ሁሉ ተለይተሽ አንቺ የተባረክሽ ነሽ፤ የማኅፀንሽም ፍሬ የተባረከ ነው። ጸጋን የተሞላሽ ሆይ፤ ደስ ይበልሽ፤ እግዚአብሔር ከአንቺ ጋር ነውና። ከተወደደው ልጅሽ ከጌታችን ከመድኃኒታችን ከኢየሱስ ክርስቶስ ዘንድ ይቅርታንና ምሕረትን እንዲለምንልን፥ ኃጢአታችንንም ያስተሰርይልን ዘንድ ሁልጊዜ ወደ እርሱ ጸልዪልን። አሜን።`,
      ge: `በስመ አብ ወወልድ ወመንፈስ ቅዱስ አሐዱ አምላክ አሜን።\n\nቅዱስ እግዚአብሔር ቅዱስ ኃያል ቅዱስ ሕያው ዘኢይመውት ዘተወልደ እማርያም እምቅድስት ድንግል ተሣሃለነ እግዚኦ። ቅዱስ እግዚአብሔር ቅዱስ ኃያል ቅዱስ ሕያው ዘኢይመውት ዘተጠምቀ በዮርዳኖስ ወተሰቅለ ዲበ ዕፀ መስቀል ተሣሃለነ እግዚኦ።\n\nስብሐት ለአብ ስብሐት ለወልድ ስብሐት ለመንፈስ ቅዱስ ይእዜኒ ወዘልፌኒ ወለዓለመ ዓለም አሜን ወአሜን ለይኩን ለይኩን።\n\nአቡነ ዘበሰማያት ይትቀደስ ስምከ ትምጻእ መንግሥትከ ወይኩን ፈቃድከ በከመ በሰማይ ከማሁ በምድር። ሲሳየነ ዘለለ ዕለትነ ሀበነ ዮም ኅድግ ለነ አበሳነ ወጌጋየነ ከመ ንሕነኒ ንኅድግ ለዘአበሰ ለነ። ኢታብአነ እግዚኦ ውስተ መንሱት አላ አድኅነነ ወባልሐነ እምኩሉ እኩይ እስመ ዚአከ ይእቲ መንግሥት ኃይል ወስብሐት ለዓለመ ዓለም አሜን።`
    }
  },
  {
    id: 'third-hour',
    name: {
      en: 'Third Hour Prayer (Selest Seat)',
      am: 'የሠልስት ጸሎት (የቀኑ 3 ሰዓት ጸሎት)',
      ge: 'ጸሎተ ሠልስት'
    },
    time: '9:00 AM (3:00 Local)',
    hourDescription: 'The Third Hour',
    theologicalSignificance: {
      en: 'This prayer commemorates Pilate sentencing Jesus Christ to death, and the descent of the Holy Spirit upon the Apostles on Pentecost at the third hour of the day.',
      am: 'ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ በጲላጦስ አደባባይ የተፈረደበት እና በበዓለ ኀምሳ መንፈስ ቅዱስ በሐዋርያት ላይ የወረደበት ሰዓት መታሰቢያ ነው።',
      ge: 'ንግባእ ኀበ እግዚአብሔር አምላክነ፤ በእንተ ኵሉ ዘገብረ ለነ፤ እስመ ረድአነ ወአድኅነነ።'
    },
    duration: '10 mins',
    text: {
      en: `O God of our salvation, Savior of the world, who in this third hour sent Your Holy Spirit upon Your holy disciples, do not withdraw Your Spirit from us, O Giver of Life.\n\nRestore us, O God, and grant us a pure heart. Renew a steadfast spirit within us. Do not cast us away from Your presence, and take not Your Holy Spirit from us. Deliver us, O Lord, and write our names in the Book of Life. For You are our God, and we are Your sheep. Amen.`,
      am: `አምላካችን ሆይ፥ በዚህ በሦስት ሰዓት ለቅዱሳን ደቀ መዛሙርትህና ሐዋርያትህ መንፈስ ቅዱስን የላክህላቸው፥ እባክህ መንፈስ ቅዱስህን ከእኛ አትውሰድብን።\n\nንጹሕ ልብን ፍጠርልን፥ ቀናውንም መንፈስ በውስጣችን አድስ። ከፊትህ አትጣለን፤ ቅዱስ መንፈስህንም ከእኛ ላይ አትውሰድ። ከኃጢአት ሁሉ አንጽተህ ለመንግሥትህ አብቃን፤ አንተ አምላካችን ነህና፥ እኛም የጅህ ሥራዎች ነን። አሜን።`,
      ge: `ኦ እግዚኦ ኢየሱስ ክርስቶስ ዘበዛቲ ሰዓት ፈነወ መንፈሰ ቅዱሰ ላዕለ አርዳኢሁ፤ ኢትንሥኦ ለዝ መንፈስ ቅዱስ እምኔነ፤ አላ ፈንዎ ውስተ ልብነ ወውስተ ነፍስነ። መሐረነ አምላክነ ወአድኅነነ።`
    }
  },
  {
    id: 'sixth-hour',
    name: {
      en: 'Sixth Hour Prayer (Keter)',
      am: 'የቀትር ጸሎት (የቀኑ 6 ሰዓት ጸሎት)',
      ge: 'ጸሎተ ቀትር'
    },
    time: '12:00 PM (6:00 Local)',
    hourDescription: 'The Sixth Hour',
    theologicalSignificance: {
      en: 'Commemorates the crucifixion of Jesus Christ on the cross at Calvary for our sins, and the darkness that covered the whole earth.',
      am: 'ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ ስለ እኛ ኃጢአት በቀራንዮ አደባባይ በመስቀል ላይ የተሰቀለበት እና ዓለም ሁሉ በጨለማ የተዋጠበት ሰዓት መታሰቢያ ነው።',
      ge: 'ዘበመስቀልከ አጥፋእከ ኃጢአተ ዓለም፤ አድኅን ነፍሳተነ እምዕደ ጸላትነ።'
    },
    duration: '12 mins',
    text: {
      en: `O Savior of the World, who stretched Your holy hands upon the Cross at the sixth hour for our salvation, accept our prayers and deliver us from the traps of the enemy.\n\nBy Your cross, O Christ, You have conquered death and brought light into the world. By Your wounds, we are healed. Forgive us our shortcomings, and look upon us with mercy. Open the gates of Paradise to us, just as You did for the penitent thief. Amen.`,
      am: `ስለ እኛ ድኅነት ሲል በስድስት ሰዓት በተቀደሰው መስቀል ላይ እጆችህን የዘረጋህ መድኃኒታችን ሆይ፤ ጸሎታችንን ተቀብለህ ከጠላት ወጥመድ አድነን።\n\nበመስቀልህ ሞትን አጥፍተሃል፤ ለዓለምም ብርሃንን ሰጥተሃል። በእግርህ ቁስል እኛ ተፈወስን። በደላችንን ይቅር በል፤ በምሕረትህም ጎብኘን። ለንስሐ ለገባው ወንበዴ ገነትን እንደከፈትክለት ለእኛም የሕይወትን ደጅ ክፈትልን። አሜን።`,
      ge: `ኦ ዘበዛቲ ሰዓት ተሰቅለ ዲበ ዕፀ መስቀል በእንተ ኃጢአተ አዳም አቡነ፤ ሰብረ ሰነደ ጌጋየነ ወአድኅነነ፤ አምላክነ ወተስፋነ።`
    }
  },
  {
    id: 'ninth-hour',
    name: {
      en: 'Ninth Hour Prayer (Tese\'at Seat)',
      am: 'የተሰዓት ጸሎት (የቀኑ 9 ሰዓት ጸሎት)',
      ge: 'ጸሎተ ተሰዓቱ ሰዓት'
    },
    time: '3:00 PM (9:00 Local)',
    hourDescription: 'The Ninth Hour',
    theologicalSignificance: {
      en: 'Commemorates the death of our Lord and Savior Jesus Christ on the Cross after giving up His Spirit, and the opening of the tombs of the saints.',
      am: 'ጌታችን መድኃኒታችን ኢየሱስ ክርስቶስ ቅድስት ነፍሱን ከሥጋው የለየበት፥ ዓለማትን ያዳነበትና የሙታን መቃብር የተከፈተበት ታላቁ ሰዓት መታሰቢያ ነው።',
      ge: 'ኦ ዘበዛቲ ሰዓት መዓዘ ሞተ ሥጋዌ እግዚኦ፤ አምክኖ ለሞተ ነፍስነ ወአድኅነነ።'
    },
    duration: '10 mins',
    text: {
      en: `O Lord Jesus Christ, who tasted death in the flesh at the ninth hour for our salvation, deaden our carnal desires and grant us spiritual life.\n\nYou commanded the thief on Your right hand, saying, "Today you shall be with Me in Paradise." Grant us, O Lord, a portion with Your saints, and do not shut the door of Your mercy against us. Guide our lives to do Your will, for Holy are You, forever and ever. Amen.`,
      am: `በዘጠኝ ሰዓት በሥጋ ሞትን የቀመስህ ጌታችን ኢየሱስ ክርስቶስ ሆይ፤ ሥጋዊ ምኞታችንን ግደልልን፤ መንፈሳዊ ሕይወትንም ስጠን።\n\nበቀኝህ ለተሰቀለው ወንበዴ "ዛሬ በገነት ከእኔ ጋር ትሆናለህ" ብለህ የቃል ኪዳን ምሕረት እንደሰጠኸው፤ እኛንም ከቅዱሳንህ ጋር ዕድል ፈንታን ስጠን። የሕይወታችንን በር አትዝጋብን፤ በፈቃድህ እንድንመላለስ እርዳን። አሜን።`,
      ge: `ኦ ዘበዛቲ ሰዓት ጸረሐ በቃሉ እግዚኦ፤ ወአወፈየ ነፍሶ ውስተ እደ አቡሁ፤ ረድአነ ወአድኅነነ እምኩሉ ጸላኢ።`
    }
  },
  {
    id: 'evening',
    name: {
      en: 'Evening Prayer (Yemeshit Tselot)',
      am: 'የምሽት ጸሎት (የማታ ጸሎት)',
      ge: 'ጸሎተ ሰርክ'
    },
    time: '6:00 PM (12:00 Local)',
    hourDescription: 'The Eleventh Hour',
    theologicalSignificance: {
      en: 'Commemorates our Lord being taken down from the Cross and wrapped in fine linen, and thanks God for protecting us through the daylight hours.',
      am: 'ጌታችን ኢየሱስ ክርስቶስ ከመስቀል የወረደበት እና በአዲስ መቃብር የተቀበረበት ሰዓት መታሰቢያ ነው። ቀኑን በሰላም ላስፈጸመን አምላካችን የምስጋና መስዋዕት የምናቀርብበት ሰዓት ነው።',
      ge: 'ጸሎተ ሰርክ ይዕረግ ቅድሜከ፤ ከመ ዕጣን ቅዱስ ዘይሠምር ፈቃደከ።'
    },
    duration: '15 mins',
    text: {
      en: `O Lord, the day has passed and evening has come. We thank You for protecting us under the shadow of Your wings during the day. Protect us through the night ahead.\n\nLet our evening prayers ascend to You like sweet incense. Send Your holy angel to guard our homes, our families, and our thoughts. Keep us alert in prayer, and grant us a peaceful rest that we may rise to praise Your holy name. Amen.`,
      am: `ቀኑ አልፎ ምሽቱ ተተክቷል፤ ጌታችን ሆይ፤ በቀኑ ብርሃን ከክፉ ሁሉ በቸርነትህ ስለጠበቅኸን እናመሰግንሃለን። በምሽቱም ጥላ ስር በሰላም ጠብቀን።\n\nየምሽት ጸሎታችን በፊትህ እንደ ጣፋጭ ዕጣን ይውጣ። በቤታችን፣ በቤተሰባችንና በሐሳባችን ላይ ቅዱሳን መላእክትህን ጠባቂ አድርገህ ላክ። በጸሎት የተጋን አድርገን፤ በሰላም አሳድረህ ስምህን ለማመስገን በጠዋት አስነሳን። አሜን።`,
      ge: `ሰላም ለኪ እያዕርገ ጸሎትነ፤ ቅድመ መንበሩ ለፈጣሪነ፤ ድንግል ማርያም ወላዲተ አምላክነ።`
    }
  },
  {
    id: 'night',
    name: {
      en: 'Night Prayer (Yemado Tselot)',
      am: 'የመኝታ ጸሎት (ከመተኛት በፊት)',
      ge: 'ጸሎተ ንዋም'
    },
    time: '9:00 PM (3:00 Local)',
    hourDescription: 'The Twelfth Hour',
    theologicalSignificance: {
      en: 'Commemorates Christ suffering in Gethsemane and praying with sweat like blood drops, and prepares the soul for sleep which is a temporary death.',
      am: 'ጌታችን በጌተሰማኒ የአልባስጥሮስ ብልቃጥ እንባ እያፈሰሰ የጸለየበት ሰዓት መታሰቢያ ነው። መኝታ የጊዜያዊ ሞት ምሳሌ ስለሆነ ነፍሳችንን ለፈጣሪ አደራ የምንሰጥበት ሰዓት ነው።',
      ge: 'ኦ አምላክነ ሀበነ ሰላመ፤ ወዕቀብ ነፍሳተነ እምኵሉ ኅሊና እኩይ።'
    },
    duration: '10 mins',
    text: {
      en: `O Lord Jesus Christ, who knelt and prayed in Gethsemane with tears and sweat, wash away the stains of our sins and grant us a tranquil and holy sleep.\n\nProtect us from the spiritual arrows of the adversary that fly in darkness. May Your cross be our shield and shelter as we sleep. Commit our souls into Your hands, for You are a faithful Guardian who neither slumbers nor sleeps. Amen.`,
      am: `በጌተሰማኒ ተንበርክከህ በዕንባና በላብ የጸለየኸው ጌታችን ኢየሱስ ክርስቶስ ሆይ፤ የኃጢአታችንን እድፍ እጠበው፤ ሰላማዊና የተቀደሰ መኝታንም ስጠን።\n\nበጨለማ ከሚበርረው ከጠላት ፍላጻ በክንፎችህ ጥላ ጠብቀን። ስንተኛ መስቀልህ ጠባቂያችን ይሁን። ነፍሳችንን በእጆችህ አደራ እንሰጣለን፤ አንተ የማታንቀላፋ ታማኝ ጠባቂያችን ነህና። አሜን።`,
      ge: `ቅድስት ድንግል ማርያም እመ አምላክ እቀቢነ በኃይለ መስቀሉ ለወልድኪ፤ ከመ ኢይቅረበነ ጸላኢ እኩይ።`
    }
  },
  {
    id: 'midnight',
    name: {
      en: 'Midnight Prayer (Menfeqe Leilit)',
      am: 'የመንፈቀ ሌሊት ጸሎት (ከሌሊቱ 6 ሰዓት)',
      ge: 'ጸሎተ መንፈቀ ሌሊት'
    },
    time: '12:00 AM (6:00 Local)',
    hourDescription: 'The Midnight Hour',
    theologicalSignificance: {
      en: 'Commemorates the birth of Christ, His resurrection from the dead, and His glorious Second Coming, all of which occurred or are expected at midnight.',
      am: 'ጌታችን የተወለደበት፥ ከሙታን የተነሳበትና በታላቅ ግርማ ለዳግም ምጽአት የሚመጣበት ታላቅ ሰዓት መታሰቢያ ነው። በሌሊት ተነስቶ ማመስገን የቅዱሳን መላእክትና የቅዱሳን አባቶች ልማድ ነው።',
      ge: 'በመንፈቀ ሌሊት እቀውም በእንተ ኵሉ ርትዕከ፤ አድኅነኒ እግዚኦ በሕግከ።'
    },
    duration: '20 mins',
    text: {
      en: `Behold, the Bridegroom comes at midnight! Blessed is that servant whom He shall find watching. But unworthy is he whom He shall find sleeping.\n\nAwake, O my soul, and do not fall into heavy slumber, lest you be shut out of the Wedding Feast of Christ. Praise the Lord with songs and hymns, for He is merciful and His covenant is everlasting. Through the prayers of St. Mary, Archangel Michael, and all saints, deliver us O Lord. Amen.`,
      am: `እነሆ፥ ሙሽራው እኩለ ሌሊት ይመጣል! ሲተጋ የምታገኘው ያ ባሪያ ብፁዕ ነው፤ ተኝቶ የምታገኘው ግን የተናቀ ነው።\n\nነፍሴ ሆይ፤ ከመንግሥተ ሰማያት በሮች ውጭ እንዳትቀሪ ተነሽና ተጊ፤ ወደ ጸሎትና ምስጋናም ተመለሺ። ጌታችንን በጣፋጭ ዝማሬና ምስጋና አወድሺው፤ እርሱ መሐሪ ነውና፤ ቃል ኪዳኑም ለዘላለም ይኖራል። በእመቤታችን፣ በቅዱስ ሚካኤልና በቅዱሳን ሁሉ ጸሎት ማረን። አሜን።`,
      ge: `ሃሌ ሉያ! እሴብሐከ እግዚኦ በኵሉ ልብየ፤ እገኒ ለከ በቅድመ መላእክትከ። ኦ ዘበመንፈቀ ሌሊት ተወልድከ ወተንሣእከ፤ አድኅነነ እምሞተ ኃጢአት።`
    }
  }
];
