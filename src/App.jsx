import { useState, useEffect } from 'react';

const FALLBACK_POSTER =
  'https://static.tvmaze.com/uploads/images/original_untouched/458/1146354.jpg';

const TRANSLATIONS = {
  mn: {
    brand: 'KINOSTREAM',
    all: 'Бүгд',
    topRated: '★ Шилдэг үнэлгээтэй',
    favorites: '♥ Дуртай',
    myLibrary: '🎬 Миний сан',
    searchPlaceholder: 'Улс, кино, анимэ хайх...',
    featuredBadge: 'ОРОН ОРНЫ ОНЦЛОХ БҮТЭЭЛ',
    watchDetails: 'Дэлгэрэнгүй & Үйл явдал',
    countriesTitle: 'Улс орноор сонгох',
    countries: {
      All: '🌍 Бүх улс',
      Mongolia: '🇲🇳 Монгол',
      USA: '🇺🇸 АНУ',
      Korea: '🇰🇷 Өмнөд Солонгос',
      Japan: '🇯🇵 Япон',
      Spain: '🇪🇸 Испани',
      UK: '🇬🇧 Их Британи',
      India: '🇮🇳 Энэтхэг',
      France: '🇫🇷 Франц',
      Germany: '🇩🇪 Герман',
    },
    genresTitle: 'Жанр ба Уур амьсгал',
    genres: {
      All: 'Бүгд',
      Historical: 'Түүхэн',
      Drama: 'Драм',
      Action: 'Экшн',
      Thriller: 'Триллер',
      Romance: 'Хайр дурлал',
      Comedy: 'Инээдмийн',
      Crime: 'Гэмт хэрэг',
      Horror: 'Аймшгийн',
      Fantasy: 'Уран зөгнөлт',
      SciFi: 'Зөгнөлт',
    },
    sortLabel: 'Эрэмбэлэх:',
    sortOptions: {
      default: 'Онцлох дараалал',
      rating: '★ Үнэлгээгээр (Өндөр → Бага)',
      year: '📅 Оноор (Шинэ → Хуучин)',
      price: '💰 Үнээр (Хямд → Үнэтэй)',
    },
    sectionAll: 'Орон орны кино сан',
    sectionTop: '★ Шилдэг үнэлгээтэй бүтээлүүд',
    sectionFav: '♥ Миний дуртай жагсаалт',
    sectionLib: '🎬 Миний сан (Төлөгдсөн)',
    emptyFav: 'Та одоогоор дуртай кино сонгоогүй байна.',
    emptyLib: 'Та одоогоор кино захиалаагүй байна. Аль ч киноны "Захиалах" товч дээр дарж нээгээрэй!',
    emptySearch: 'Сонгосон улс, жанрт тохирох кино олдсонгүй.',
    resetFilters: 'Бүх шүүлтүүр цэвэрлэх',
    synopsisTitle: 'Үйл явдлын товч танилцуулга',
    year: 'он',
    orderShort: 'Захиалах',
    purchasedBadge: '✓ Нээгдсэн',
    watchNowBtn: '▶ Одоо шууд үзэх',
    itemsCount: 'бүтээл',
    rentLabel: 'Түрээс (48 цаг)',
    buyLabel: 'Худалдан авах',
    qpay: 'QPay',
    card: 'Банкны карт',
    payNow: 'Төлбөр төлөх',
    paying: 'Шалгаж байна...',
    paidDone: 'Амжилттай! "Миний сан"-д нэмэгдлээ.',
  },
  en: {
    brand: 'KINOSTREAM',
    all: 'All',
    topRated: '★ Top Rated',
    favorites: '♥ Favorites',
    myLibrary: '🎬 My Library',
    searchPlaceholder: 'Search country, movie, anime...',
    featuredBadge: 'WORLD CINEMA SPOTLIGHT',
    watchDetails: 'Details & Storyline',
    countriesTitle: 'Browse by Country',
    countries: {
      All: '🌍 All Countries',
      Mongolia: '🇲🇳 Mongolia',
      USA: '🇺🇸 USA',
      Korea: '🇰🇷 South Korea',
      Japan: '🇯🇵 Japan',
      Spain: '🇪🇸 Spain',
      UK: '🇬🇧 United Kingdom',
      India: '🇮🇳 India',
      France: '🇫🇷 France',
      Germany: '🇩🇪 Germany',
    },
    genresTitle: 'Genre & Atmosphere',
    genres: {
      All: 'All',
      Historical: 'Historical',
      Drama: 'Drama',
      Action: 'Action',
      Thriller: 'Thriller',
      Romance: 'Romance',
      Comedy: 'Comedy',
      Crime: 'Crime',
      Horror: 'Horror',
      Fantasy: 'Fantasy',
      SciFi: 'Sci-Fi',
    },
    sortLabel: 'Sort by:',
    sortOptions: {
      default: 'Featured',
      rating: '★ Rating (High → Low)',
      year: '📅 Year (Newest)',
      price: '💰 Price (Low → High)',
    },
    sectionAll: 'World Cinema Catalog',
    sectionTop: '★ Highest Rated Picks',
    sectionFav: '♥ My Favorites List',
    sectionLib: '🎬 My Library (Unlocked)',
    emptyFav: 'No favorite titles saved yet.',
    emptyLib: 'No ordered titles yet. Click "Order" on any title to unlock!',
    emptySearch: 'No titles match your selected filters.',
    resetFilters: 'Reset All Filters',
    synopsisTitle: 'Storyline & Synopsis',
    year: 'Year',
    orderShort: 'Order',
    purchasedBadge: '✓ Unlocked',
    watchNowBtn: '▶ Watch Now',
    itemsCount: 'titles',
    rentLabel: 'Rent (48 Hours)',
    buyLabel: 'Buy Forever',
    qpay: 'QPay',
    card: 'Bank Card',
    payNow: 'Pay Now',
    paying: 'Processing...',
    paidDone: 'Success! Added to My Library.',
  },
};

const MOOD_THEMES = {
  All: { orb1: 'bg-violet-600/20', orb2: 'bg-cyan-500/15', glow: 'hover:border-violet-500/50', accent: 'text-cyan-400' },
  Historical: { orb1: 'bg-amber-600/25', orb2: 'bg-orange-500/15', glow: 'hover:border-amber-500/60', accent: 'text-amber-400' },
  Horror: { orb1: 'bg-red-700/30', orb2: 'bg-rose-900/25', glow: 'hover:border-red-500/60', accent: 'text-red-400' },
  Thriller: { orb1: 'bg-emerald-600/20', orb2: 'bg-teal-800/25', glow: 'hover:border-emerald-400/60', accent: 'text-emerald-400' },
  SciFi: { orb1: 'bg-sky-500/25', orb2: 'bg-indigo-600/25', glow: 'hover:border-sky-400/60', accent: 'text-sky-400' },
  Fantasy: { orb1: 'bg-fuchsia-600/25', orb2: 'bg-purple-700/25', glow: 'hover:border-fuchsia-400/60', accent: 'text-fuchsia-400' },
  Romance: { orb1: 'bg-pink-500/25', orb2: 'bg-rose-400/20', glow: 'hover:border-pink-400/60', accent: 'text-pink-400' },
  Action: { orb1: 'bg-orange-600/25', orb2: 'bg-red-600/20', glow: 'hover:border-orange-500/60', accent: 'text-orange-400' },
  Crime: { orb1: 'bg-slate-500/25', orb2: 'bg-amber-700/20', glow: 'hover:border-amber-400/50', accent: 'text-amber-300' },
  Drama: { orb1: 'bg-indigo-600/25', orb2: 'bg-blue-700/20', glow: 'hover:border-indigo-400/60', accent: 'text-indigo-400' },
  Comedy: { orb1: 'bg-yellow-500/20', orb2: 'bg-lime-500/15', glow: 'hover:border-yellow-400/60', accent: 'text-yellow-400' },
};

const WORLD_MOVIES = [
  // 🇲🇳 МОНГОЛ (4)
  {
    id: 101,
    name: 'Зүрхний хилэн',
    country: 'Mongolia',
    countryBadge: '🇲🇳 Монгол',
    primaryMood: 'Historical',
    genres: ['Historical', 'Action', 'Drama'],
    premiered: '2017',
    duration: '2ц 25м',
    rentPrice: 4500,
    buyPrice: 12900,
    rating: 9.4,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/48/122213.jpg',
    summary_mn: 'Манжийн дарлалын үед эх орон, газар шороо, эрх чөлөөнийхөө төлөө амь биеэ үл хайрлан тэмцсэн Монгол эрсийн эр зориг, нөхөрлөлийн түүх.',
    summary_en: 'Set during the Qing dynasty’s rule, brave Mongolian warriors unite to defend their homeland and freedom.',
  },
  {
    id: 102,
    name: 'Тунгалаг Тамир',
    country: 'Mongolia',
    countryBadge: '🇲🇳 Монгол',
    primaryMood: 'Historical',
    genres: ['Historical', 'Drama'],
    premiered: '1970',
    duration: '3 анги',
    rentPrice: 3500,
    buyPrice: 9900,
    rating: 9.6,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/0/1371.jpg',
    summary_mn: 'Ч.Лодойдамбын алдарт романаас сэдэвлэн бүтээсэн Монголын кино урлагийн алтан сан хөмрөгийн шилдэг түүхэн драм.',
    summary_en: 'A classic masterpiece of Mongolian cinema adapted from Ch. Lodoidamba’s iconic novel.',
  },
  {
    id: 103,
    name: 'Би чамд хайртай',
    country: 'Mongolia',
    countryBadge: '🇲🇳 Монгол',
    primaryMood: 'Romance',
    genres: ['Romance', 'Drama'],
    premiered: '1985',
    duration: '1ц 45м',
    rentPrice: 3500,
    buyPrice: 9900,
    rating: 9.3,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/228/571288.jpg',
    summary_mn: 'Оюутан залуусын гэгээн хайр дурлал, нөхөрлөл, амьдралын сорилт ба үнэнч сэтгэлийн үнэ цэнийг өгүүлэх Монголын шилдэг хайрын кино.',
    summary_en: 'A beloved Mongolian romantic drama capturing first love and friendship among university students.',
  },
  {
    id: 104,
    name: 'Хотула Гүнж',
    country: 'Mongolia',
    countryBadge: '🇲🇳 Монгол',
    primaryMood: 'Action',
    genres: ['Historical', 'Action'],
    premiered: '2021',
    duration: '2ц 10м',
    rentPrice: 5000,
    buyPrice: 13900,
    rating: 8.9,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/463/1158976.jpg',
    summary_mn: 'Хайду хааны охин, хэнд ч ялагдаж байгаагүй домогт дайчин Хотула гүнжийн эрэлхэг тулааны түүх.',
    summary_en: 'The epic historical action tale of undefeated Mongolian warrior Princess Khutulun.',
  },

  // 🇺🇸 АНУ (4)
  {
    id: 201,
    name: 'Breaking Bad',
    country: 'USA',
    countryBadge: '🇺🇸 АНУ',
    primaryMood: 'Crime',
    genres: ['Drama', 'Crime', 'Thriller'],
    premiered: '2008',
    duration: '5 улирал',
    rentPrice: 4500,
    buyPrice: 14500,
    rating: 9.5,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/501/1253519.jpg',
    summary_mn: 'Эдгэршгүй хорт хавдартай болсноо мэдсэн химийн багш Уолтер Уайт гэр бүлийнхээ ирээдүйг баталгаажуулахын тулд гэмт хэргийн ертөнцөд хөл тавина.',
    summary_en: 'A chemistry teacher diagnosed with cancer turns to manufacturing drugs to secure his family’s future.',
  },
  {
    id: 202,
    name: 'Stranger Things',
    country: 'USA',
    countryBadge: '🇺🇸 АНУ',
    primaryMood: 'SciFi',
    genres: ['Drama', 'Horror', 'SciFi'],
    premiered: '2016',
    duration: '4 улирал',
    rentPrice: 4000,
    buyPrice: 12500,
    rating: 8.8,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/515/1289401.jpg',
    summary_mn: '1980-аад оны жижиг хотод нэгэн хүү ор сураггүй алга болсноор нууц туршилт ба нөгөө ертөнцийн аймшигт нууцууд ил болно.',
    summary_en: 'When a young boy vanishes, a small town uncovers secret experiments and supernatural forces.',
  },
  {
    id: 203,
    name: 'The Last of Us',
    country: 'USA',
    countryBadge: '🇺🇸 АНУ',
    primaryMood: 'Horror',
    genres: ['Action', 'Drama', 'Horror'],
    premiered: '2023',
    duration: '2 улирал',
    rentPrice: 5000,
    buyPrice: 14900,
    rating: 8.9,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/444/1111710.jpg',
    summary_mn: 'Сүйрсэн Америк даяар халдварт дархлаатай Элли охиныг аюулгүй газарт хүргэх Жоэлийн хүнд аялал.',
    summary_en: 'Joel is hired to smuggle 14-year-old Ellie across a post-apocalyptic America.',
  },
  {
    id: 204,
    name: 'Friends',
    country: 'USA',
    countryBadge: '🇺🇸 АНУ',
    primaryMood: 'Comedy',
    genres: ['Comedy', 'Romance'],
    premiered: '1994',
    duration: '10 улирал',
    rentPrice: 3500,
    buyPrice: 11000,
    rating: 9.0,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/41/104550.jpg',
    summary_mn: 'Нью-Йорк хотын Манхэттен дүүрэгт амьдардаг зургаан дотнын найзын хөгжилтэй, хайр дурлалтай өдөр тутмын амьдрал.',
    summary_en: 'Follows the personal and professional lives of six twenty- to thirty-something friends living in Manhattan.',
  },

  // 🇰🇷 ӨМНӨД СОЛОНГОС (4)
  {
    id: 301,
    name: 'Squid Game',
    country: 'Korea',
    countryBadge: '🇰🇷 Солонгос',
    primaryMood: 'Thriller',
    genres: ['Thriller', 'Drama', 'Action'],
    premiered: '2021',
    duration: '2 улирал',
    rentPrice: 4500,
    buyPrice: 13500,
    rating: 8.8,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/357/893450.jpg',
    summary_mn: 'Өрөнд баригдсан 456 оролцогч асар их мөнгөн шагналын төлөө хүүхдийн тоглоом тоглох нууц тэмцээнд оролцоно.',
    summary_en: 'Hundreds of cash-strapped players compete in deadly children’s games for a massive prize.',
  },
  {
    id: 302,
    name: 'All of Us Are Dead',
    country: 'Korea',
    countryBadge: '🇰🇷 Солонгос',
    primaryMood: 'Horror',
    genres: ['Horror', 'Action', 'Thriller'],
    premiered: '2022',
    duration: '1 улирал',
    rentPrice: 4000,
    buyPrice: 11900,
    rating: 8.6,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/391/978042.jpg',
    summary_mn: 'Ахлах сургуульд зомби вирус гэнэт тархахад сурагчид амьд үлдэхийн тулд сургуулиасаа гарах гарц хайна.',
    summary_en: 'A high school becomes ground zero for a zombie virus outbreak, forcing students to fight for survival.',
  },
  {
    id: 303,
    name: 'Crash Landing on You',
    country: 'Korea',
    countryBadge: '🇰🇷 Солонгос',
    primaryMood: 'Romance',
    genres: ['Romance', 'Drama', 'Comedy'],
    premiered: '2019',
    duration: '16 анги',
    rentPrice: 4000,
    buyPrice: 12000,
    rating: 9.1,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/228/571288.jpg',
    summary_mn: 'Шүхрээр нисэж явсан Өмнөд Солонгосын баян өв залгамжлагч бүсгүй шуурганд туугдан Хойд Солонгост газардана.',
    summary_en: 'A South Korean heiress accidentally paraglides into North Korea and meets an army officer who decides to help her.',
  },
  {
    id: 304,
    name: 'Kingdom',
    country: 'Korea',
    countryBadge: '🇰🇷 Солонгос',
    primaryMood: 'Historical',
    genres: ['Historical', 'Horror', 'Action'],
    premiered: '2019',
    duration: '2 улирал',
    rentPrice: 4500,
    buyPrice: 12900,
    rating: 8.9,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/246/615298.jpg',
    summary_mn: 'Чусоны үеийн хаант улсад нууцлаг тахал дэгдэж, угсаа залгамжлах ханхүү ард түмнээ аврахаар тэмцэнэ.',
    summary_en: 'While strange rumors about their ill King grip a kingdom, the crown prince becomes their only hope against a mysterious plague.',
  },

  // 🇯🇵 ЯПОН (4)
  {
    id: 401,
    name: 'Attack on Titan',
    country: 'Japan',
    countryBadge: '🇯🇵 Япон',
    primaryMood: 'Fantasy',
    genres: ['Action', 'Drama', 'Fantasy'],
    premiered: '2013',
    duration: '4 улирал',
    rentPrice: 4000,
    buyPrice: 12000,
    rating: 9.1,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/458/1146354.jpg',
    summary_mn: 'Хэрэмний цаанаас аварга биет титанууд довтолсны дараа Эрен Йегер титануудыг устгах тангараг өргөнө.',
    summary_en: 'Young Eren Jaeger vows to cleanse the earth of the giant humanoid Titans threatening humanity.',
  },
  {
    id: 402,
    name: 'Death Note',
    country: 'Japan',
    countryBadge: '🇯🇵 Япон',
    primaryMood: 'Thriller',
    genres: ['Crime', 'Thriller', 'Fantasy'],
    premiered: '2006',
    duration: '37 анги',
    rentPrice: 3500,
    buyPrice: 10500,
    rating: 9.0,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/26/65341.jpg',
    summary_mn: 'Нэрийг нь бичсэн хэнийг ч үхэлд хүргэх дэвтэр олсон Лайт Ягами болон суут мөрдөгч L нарын оюуны ширүүн тулаан.',
    summary_en: 'A student discovers a notebook capable of killing anyone whose name is written in it.',
  },
  {
    id: 403,
    name: 'Demon Slayer',
    country: 'Japan',
    countryBadge: '🇯🇵 Япон',
    primaryMood: 'Action',
    genres: ['Action', 'Fantasy'],
    premiered: '2019',
    duration: '4 улирал',
    rentPrice: 4000,
    buyPrice: 11500,
    rating: 8.8,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/463/1158976.jpg',
    summary_mn: 'Чөтгөр болон хувирсан дүүгээ буцаан хүн болгохын тулд Танжиро чөтгөр ангуучдын эгнээнд нэгдэнэ.',
    summary_en: 'Tanjiro joins the Demon Slayer Corps to find a cure for his sister Nezuko.',
  },
  {
    id: 404,
    name: 'Alice in Borderland',
    country: 'Japan',
    countryBadge: '🇯🇵 Япон',
    primaryMood: 'SciFi',
    genres: ['SciFi', 'Thriller', 'Action'],
    premiered: '2020',
    duration: '2 улирал',
    rentPrice: 4500,
    buyPrice: 12900,
    rating: 8.7,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/435/1088573.jpg',
    summary_mn: 'Эзгүй хоосорсон Токио хотод гэнэт сэрсэн залуус амьд үлдэхийн тулд аюултай хөзрийн тоглоомуудад ялах ёстой болно.',
    summary_en: 'Obsessed gamer Arisu suddenly finds himself in a strange, emptied-out version of Tokyo in which he and his friends must compete in dangerous games.',
  },

  // 🇪🇸 ИСПАНИ (3)
  {
    id: 501,
    name: 'Money Heist (La Casa de Papel)',
    country: 'Spain',
    countryBadge: '🇪🇸 Испани',
    primaryMood: 'Action',
    genres: ['Crime', 'Action', 'Thriller'],
    premiered: '2017',
    duration: '5 улирал',
    rentPrice: 4500,
    buyPrice: 13000,
    rating: 8.9,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/366/915471.jpg',
    summary_mn: 'Профессор хэмээх суут ухаантан Испанийн Хааны Зоосны Ордонд түүхэн дээрэм хийхээр 8 хүнийг удирдана.',
    summary_en: 'The Professor plans the biggest heist in recorded history inside the Royal Mint of Spain.',
  },
  {
    id: 502,
    name: 'Elite',
    country: 'Spain',
    countryBadge: '🇪🇸 Испани',
    primaryMood: 'Thriller',
    genres: ['Crime', 'Drama', 'Thriller'],
    premiered: '2018',
    duration: '7 улирал',
    rentPrice: 4000,
    buyPrice: 11500,
    rating: 8.3,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/467/1169581.jpg',
    summary_mn: 'Испанийн хамгийн нэр хүндтэй хувийн сургуульд элссэн жирийн гурван сурагч болон баячуудын хүүхдүүдийн зөрчил.',
    summary_en: 'When three working-class teens enroll in an exclusive private school in Spain, a clash leads to murder.',
  },
  {
    id: 503,
    name: 'Berlin',
    country: 'Spain',
    countryBadge: '🇪🇸 Испани',
    primaryMood: 'Romance',
    genres: ['Crime', 'Romance', 'Action'],
    premiered: '2023',
    duration: '1 улирал',
    rentPrice: 4500,
    buyPrice: 12500,
    rating: 8.4,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/495/1239895.jpg',
    summary_mn: 'Парис хотын хамгийн том үнэт эдлэлийн дуудлага худалдааны төвөөс 44 сая еврогийн эрдэнэс хулгайлах Берлиний төлөвлөгөө.',
    summary_en: 'Back to his golden age before the events of Money Heist, Berlin and a masterful gang gather in Paris to plan one of his most ambitious robberies.',
  },

  // 🇬🇧 ИХ БРИТАНИ (3)
  {
    id: 601,
    name: 'Peaky Blinders',
    country: 'UK',
    countryBadge: '🇬🇧 Их Британи',
    primaryMood: 'Crime',
    genres: ['Crime', 'Drama', 'Historical'],
    premiered: '2013',
    duration: '6 улирал',
    rentPrice: 4500,
    buyPrice: 13500,
    rating: 9.0,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/48/122213.jpg',
    summary_mn: '1920-иод оны Английн Бирмингем хотод Томас Шелби тэргүүтэй бүлэглэл эрх мэдлийн төлөө ширүүн тэмцэл өрнүүлнэ.',
    summary_en: 'A gangster family epic set in post-WWI Birmingham, England, led by crime boss Tommy Shelby.',
  },
  {
    id: 602,
    name: 'Sherlock',
    country: 'UK',
    countryBadge: '🇬🇧 Их Британи',
    primaryMood: 'Thriller',
    genres: ['Crime', 'Drama', 'Thriller'],
    premiered: '2010',
    duration: '4 улирал',
    rentPrice: 4500,
    buyPrice: 13500,
    rating: 9.2,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/0/1371.jpg',
    summary_mn: 'Орчин үеийн Лондон хотод суут мөрдөгч Шерлок Холмс болон доктор Ватсон нар хамгийн ээдрээтэй хэргүүдийг илрүүлнэ.',
    summary_en: 'A modern update finds the famous sleuth and his doctor partner solving crime in 21st-century London.',
  },
  {
    id: 603,
    name: 'The Crown',
    country: 'UK',
    countryBadge: '🇬🇧 Их Британи',
    primaryMood: 'Historical',
    genres: ['Historical', 'Drama'],
    premiered: '2016',
    duration: '6 улирал',
    rentPrice: 4500,
    buyPrice: 13500,
    rating: 8.8,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/484/1210153.jpg',
    summary_mn: 'Их Британийн Хатан хаан II Элизабетийн хаанчлалын он жилүүд, улс төрийн сорилт ба хааны гэр бүлийн дотоод түүх.',
    summary_en: 'Follows the political rivalries and romance of Queen Elizabeth II’s reign and the events that shaped the second half of the twentieth century.',
  },

  // 🇮🇳 ЭНЭТХЭГ (2)
  {
    id: 701,
    name: 'Sacred Games',
    country: 'India',
    countryBadge: '🇮🇳 Энэтхэг',
    primaryMood: 'Crime',
    genres: ['Crime', 'Thriller', 'Drama'],
    premiered: '2018',
    duration: '2 улирал',
    rentPrice: 4000,
    buyPrice: 11500,
    rating: 8.7,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/161/403639.jpg',
    summary_mn: 'Мумбай хотыг 25 хоногийн дотор сүйрүүлэх аюулаас аврахын тулд цагдаагийн офицер гэмт хэргийн ертөнцийн нууцыг мөрдөнө.',
    summary_en: 'A link in their pasts leads an honest cop to a fugitive gang boss whose cryptic warning spurs a quest to save Mumbai.',
  },
  {
    id: 702,
    name: 'Mirzapur',
    country: 'India',
    countryBadge: '🇮🇳 Энэтхэг',
    primaryMood: 'Action',
    genres: ['Crime', 'Action', 'Thriller'],
    premiered: '2018',
    duration: '3 улирал',
    rentPrice: 4000,
    buyPrice: 11500,
    rating: 8.6,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/277/693433.jpg',
    summary_mn: 'Хойд Энэтхэгийн Мирзапур хотын эрх мэдэл, хууль бус наймаа ба гэр бүлийн өшөө авалтын ширүүн тэмцэл.',
    summary_en: 'A shocking incident at a wedding procession ignites a series of events entangling the lives of two families in the lawless city of Mirzapur.',
  },

  // 🇫🇷 ФРАНЦ (2)
  {
    id: 801,
    name: 'Lupin',
    country: 'France',
    countryBadge: '🇫🇷 Франц',
    primaryMood: 'Crime',
    genres: ['Crime', 'Thriller', 'Action'],
    premiered: '2021',
    duration: '3 хэсэг',
    rentPrice: 4500,
    buyPrice: 12900,
    rating: 8.6,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/291/728955.jpg',
    summary_mn: 'Эцгийгээ хилс хэрэгт гүтгэгдсэний өшөөг авахаар Ассан Диоп домогт хулгайч Арсен Люпений арга барилаар хөдөлнө.',
    summary_en: 'Inspired by the adventures of Arsène Lupin, gentleman thief Assane Diop sets out to avenge his father.',
  },
  {
    id: 802,
    name: 'Emily in Paris',
    country: 'France',
    countryBadge: '🇫🇷 Франц',
    primaryMood: 'Comedy',
    genres: ['Comedy', 'Romance', 'Drama'],
    premiered: '2020',
    duration: '4 улирал',
    rentPrice: 4000,
    buyPrice: 11900,
    rating: 8.1,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/529/1324561.jpg',
    summary_mn: 'Парис хотын маркетингийн компанид ажиллахаар ирсэн залуу бүсгүйн загвар, хайр дурлал, соёлын сонирхолтой ялгаанууд.',
    summary_en: 'A young American woman from the Midwest is hired by a marketing firm in Paris to provide them with an American perspective on things.',
  },

  // 🇩🇪 ГЕРМАН (2)
  {
    id: 901,
    name: 'Dark',
    country: 'Germany',
    countryBadge: '🇩🇪 Герман',
    primaryMood: 'SciFi',
    genres: ['SciFi', 'Thriller', 'Drama'],
    premiered: '2017',
    duration: '3 улирал',
    rentPrice: 4500,
    buyPrice: 13500,
    rating: 9.1,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/137/343381.jpg',
    summary_mn: 'Германы жижиг хотод хоёр хүүхэд алга болсноор дөрвөн гэр бүлийн цаг хугацаа дамжсан нууц холбоо ил болно.',
    summary_en: 'A family saga with a supernatural twist set in a German town where the disappearance of two young children exposes time-travel secrets.',
  },
  {
    id: 902,
    name: 'Barbarians',
    country: 'Germany',
    countryBadge: '🇩🇪 Герман',
    primaryMood: 'Historical',
    genres: ['Historical', 'Action', 'Drama'],
    premiered: '2020',
    duration: '2 улирал',
    rentPrice: 4000,
    buyPrice: 12000,
    rating: 8.3,
    poster: 'https://static.tvmaze.com/uploads/images/original_untouched/275/689056.jpg',
    summary_mn: 'МЭ 9 онд Ромын эзэнт гүрний цэргүүдийн эсрэг Герман овог аймгууд нэгдэж түүхэн тулаан хийсэн бодит үйл явдал.',
    summary_en: 'Torn between the mighty empire that raised him and his own tribal people, a Roman officer’s conflicted allegiances lead to an epic historical clash.',
  },
];

const COUNTRY_LIST = [
  'All',
  'Mongolia',
  'USA',
  'Korea',
  'Japan',
  'Spain',
  'UK',
  'India',
  'France',
  'Germany',
];

const GENRE_LIST = [
  'All',
  'Historical',
  'Drama',
  'Action',
  'Thriller',
  'Romance',
  'Comedy',
  'Crime',
  'Horror',
  'Fantasy',
  'SciFi',
];

const formatMNT = (amount) => `${Number(amount || 0).toLocaleString('en-US')}₮`;

export default function App() {
  const [lang, setLang] = useState('mn');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('All');
  const [selectedGenre, setSelectedGenre] = useState('All');
  const [sortBy, setSortBy] = useState('default');
  const [selectedShow, setSelectedShow] = useState(null);
  const [hoveredShow, setHoveredShow] = useState(null);

  // Богино төлбөрийн цонх
  const [checkoutShow, setCheckoutShow] = useState(null);
  const [planType, setPlanType] = useState('rent');
  const [paymentMethod, setPaymentMethod] = useState('qpay');
  const [isPaying, setIsPaying] = useState(false);
  const [paidSuccess, setPaidSuccess] = useState(false);

  const t = TRANSLATIONS[lang];

  const [favorites, setFavorites] = useState(() => {
    try {
      const saved = localStorage.getItem('kinostream_favorites');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [purchasedItems, setPurchasedItems] = useState(() => {
    try {
      const saved = localStorage.getItem('kinostream_purchased');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem('kinostream_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('kinostream_purchased', JSON.stringify(purchasedItems));
  }, [purchasedItems]);

  const activeMoodKey =
    selectedShow?.primaryMood ||
    hoveredShow?.primaryMood ||
    (selectedGenre !== 'All' ? selectedGenre : 'All');
  const currentTheme = MOOD_THEMES[activeMoodKey] || MOOD_THEMES.All;

  const handleImageError = (e) => {
    if (e.currentTarget.src !== FALLBACK_POSTER) {
      e.currentTarget.src = FALLBACK_POSTER;
    }
  };

  // Улс дээр дарахад тухайн улсын кинонуудыг шууд гаргах (бусад саад болох таб/жанрыг цэвэрлэнэ)
  const handleSelectCountry = (country) => {
    setSelectedCountry(country);
    if (activeTab === 'favorites' || activeTab === 'library') {
      setActiveTab('all');
    }
  };

  const toggleFavorite = (e, show) => {
    e.stopPropagation();
    setFavorites((prev) => {
      const exists = prev.some((item) => item.id === show.id);
      return exists ? prev.filter((item) => item.id !== show.id) : [...prev, show];
    });
  };

  const isFavorite = (id) => favorites.some((item) => item.id === id);
  const isPurchased = (id) => purchasedItems.some((item) => item.id === id);

  const openQuickCheckout = (e, show) => {
    if (e) e.stopPropagation();
    setSelectedShow(null);
    setCheckoutShow(show);
    setPlanType('rent');
    setPaymentMethod('qpay');
    setPaidSuccess(false);
  };

  const handleQuickPay = (e) => {
    e.preventDefault();
    setIsPaying(true);
    setTimeout(() => {
      setIsPaying(false);
      setPaidSuccess(true);
      setPurchasedItems((prev) => {
        const filtered = prev.filter((item) => item.id !== checkoutShow.id);
        return [{ ...checkoutShow, purchasedPlan: planType }, ...filtered];
      });
      setTimeout(() => {
        setCheckoutShow(null);
      }, 800);
    }, 550);
  };

  const resetAllFilters = () => {
    setSearchQuery('');
    setActiveTab('all');
    setSelectedCountry('All');
    setSelectedGenre('All');
    setSortBy('default');
  };

  const getSummary = (show) => (lang === 'mn' ? show.summary_mn : show.summary_en);

  const getFilteredShows = () => {
    let baseList =
      activeTab === 'favorites'
        ? [...favorites]
        : activeTab === 'library'
        ? [...purchasedItems]
        : [...WORLD_MOVIES];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      baseList = baseList.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.country.toLowerCase().includes(q) ||
          s.countryBadge.toLowerCase().includes(q) ||
          getSummary(s).toLowerCase().includes(q)
      );
    }

    if (activeTab === 'top') {
      baseList = baseList.filter((s) => (s.rating || 0) >= 9.0);
    }

    if (selectedCountry !== 'All') {
      baseList = baseList.filter((s) => s.country === selectedCountry);
    }

    if (selectedGenre !== 'All') {
      baseList = baseList.filter((s) =>
        s.genres?.some((g) => g.toLowerCase() === selectedGenre.toLowerCase())
      );
    }

    if (sortBy === 'rating') {
      baseList.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    } else if (sortBy === 'year') {
      baseList.sort((a, b) => parseInt(b.premiered, 10) - parseInt(a.premiered, 10));
    } else if (sortBy === 'price') {
      baseList.sort((a, b) => (a.rentPrice || 0) - (b.rentPrice || 0));
    }

    return baseList;
  };

  const displayedShows = getFilteredShows();
  const featuredShow = WORLD_MOVIES[0];

  return (
    <div className="relative min-h-screen bg-[#06080e] text-slate-100 overflow-x-hidden selection:bg-violet-600 selection:text-white">
      {/* Киноны онцлогт тохирсон динамик арын фон */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div
          className={`absolute -top-32 -left-24 w-[520px] h-[520px] rounded-full blur-[140px] transition-colors duration-700 ${currentTheme.orb1}`}
        />
        <div
          className={`absolute top-1/3 -right-24 w-[480px] h-[480px] rounded-full blur-[140px] transition-colors duration-700 ${currentTheme.orb2}`}
        />
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-[#06080e]/85 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-5">
            <button
              onClick={resetAllFilters}
              className="text-xl sm:text-2xl font-black tracking-wider bg-gradient-to-r from-violet-400 via-fuchsia-400 to-cyan-400 bg-clip-text text-transparent cursor-pointer"
            >
              {t.brand}
            </button>

            <nav className="flex items-center gap-1 bg-white/5 p-1 rounded-xl border border-white/10 overflow-x-auto">
              <button
                onClick={() => setActiveTab('all')}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                  activeTab === 'all' ? 'bg-violet-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.all}
              </button>
              <button
                onClick={() => setActiveTab('top')}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition cursor-pointer whitespace-nowrap ${
                  activeTab === 'top'
                    ? 'bg-amber-500 text-slate-950 font-semibold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {t.topRated}
              </button>
              <button
                onClick={() => setActiveTab('favorites')}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  activeTab === 'favorites' ? 'bg-rose-600 text-white' : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{t.favorites}</span>
                <span className="px-1.5 py-0.5 text-xs rounded-full bg-black/40">{favorites.length}</span>
              </button>
              <button
                onClick={() => setActiveTab('library')}
                className={`px-3 py-1.5 rounded-lg text-xs sm:text-sm font-medium transition flex items-center gap-1.5 cursor-pointer whitespace-nowrap ${
                  activeTab === 'library'
                    ? 'bg-emerald-500 text-slate-950 font-bold'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{t.myLibrary}</span>
                <span className="px-1.5 py-0.5 text-xs rounded-full bg-black/30">{purchasedItems.length}</span>
              </button>
            </nav>
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              className="flex-1 sm:w-64 px-3.5 py-2 rounded-xl bg-white/5 border border-white/10 text-sm text-white placeholder-slate-400 focus:outline-none focus:border-violet-500"
            />

            <div className="flex items-center bg-white/5 border border-white/10 rounded-xl p-1 shrink-0">
              <button
                onClick={() => setLang('mn')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  lang === 'mn' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                MN
              </button>
              <button
                onClick={() => setLang('en')}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                  lang === 'en' ? 'bg-cyan-500 text-slate-950' : 'text-slate-400 hover:text-white'
                }`}
              >
                EN
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      {activeTab === 'all' &&
        !searchQuery &&
        selectedGenre === 'All' &&
        selectedCountry === 'All' && (
          <section className="relative z-10 overflow-hidden border-b border-white/10">
            <div className="absolute inset-0">
              <img
                src={featuredShow.poster}
                alt={featuredShow.name}
                onError={handleImageError}
                className="w-full h-full object-cover opacity-25 blur-sm scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#06080e] via-[#06080e]/75 to-transparent" />
              <div className="absolute inset-0 bg-gradient-to-r from-[#06080e] via-[#06080e]/70 to-transparent" />
            </div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 py-9 flex flex-col md:flex-row items-center gap-8">
              <div className="flex-1 space-y-3 text-center md:text-left">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
                  {t.featuredBadge} • {featuredShow.countryBadge} • ★ {featuredShow.rating}
                </span>
                <h2 className="text-3xl sm:text-5xl font-extrabold text-white">{featuredShow.name}</h2>
                <p className="text-sm sm:text-base text-slate-300 max-w-2xl line-clamp-2">
                  {getSummary(featuredShow)}
                </p>
                <div className="pt-2 flex flex-wrap items-center justify-center md:justify-start gap-3">
                  <button
                    onClick={(e) => openQuickCheckout(e, featuredShow)}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold text-sm shadow-lg cursor-pointer"
                  >
                    {t.orderShort} • {formatMNT(featuredShow.rentPrice)}
                  </button>
                  <button
                    onClick={() => setSelectedShow(featuredShow)}
                    className="px-5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold text-sm cursor-pointer"
                  >
                    {t.watchDetails}
                  </button>
                </div>
              </div>

              <div
                onClick={() => setSelectedShow(featuredShow)}
                className="w-40 sm:w-44 shrink-0 rounded-2xl overflow-hidden border border-white/15 shadow-2xl cursor-pointer hover:scale-105 transition"
              >
                <img
                  src={featuredShow.poster}
                  alt={featuredShow.name}
                  onError={handleImageError}
                  className="w-full aspect-[2/3] object-cover"
                />
              </div>
            </div>
          </section>
        )}

      {/* Main Content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-7">
        {/* Улс орноор шүүх цэс + Эрэмбэлэх */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 pb-5 mb-5 border-b border-white/10">
          <div>
            <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2.5">
              {t.countriesTitle}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {COUNTRY_LIST.map((country) => {
                const active = selectedCountry === country;
                const count =
                  country === 'All'
                    ? WORLD_MOVIES.length
                    : WORLD_MOVIES.filter((m) => m.country === country).length;

                return (
                  <button
                    key={country}
                    onClick={() => handleSelectCountry(country)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-semibold transition flex items-center gap-1.5 cursor-pointer ${
                      active
                        ? 'bg-white text-slate-950 shadow-md'
                        : 'bg-white/5 text-slate-300 border border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span>{t.countries[country]}</span>
                    <span
                      className={`text-[11px] px-1.5 py-0.2 rounded-full ${
                        active ? 'bg-slate-900/15 text-slate-900' : 'bg-white/10 text-slate-400'
                      }`}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-xs text-slate-400">{t.sortLabel}</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="px-3 py-2 rounded-xl bg-[#111625] border border-white/15 text-xs sm:text-sm text-slate-200 focus:outline-none cursor-pointer"
            >
              <option value="default">{t.sortOptions.default}</option>
              <option value="rating">{t.sortOptions.rating}</option>
              <option value="year">{t.sortOptions.year}</option>
              <option value="price">{t.sortOptions.price}</option>
            </select>
          </div>
        </div>

        {/* Жанр цэс */}
        <div className="mb-7">
          <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-2.5">
            {t.genresTitle}
          </p>
          <div className="flex flex-wrap items-center gap-1.5">
            {GENRE_LIST.map((genre) => {
              const isSelected = selectedGenre === genre;
              return (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium transition cursor-pointer ${
                    isSelected
                      ? 'bg-cyan-500 text-slate-950 font-bold shadow-lg shadow-cyan-500/25'
                      : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:bg-white/10'
                  }`}
                >
                  {t.genres[genre]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Section Title */}
        <div className="flex items-center justify-between mb-5">
          <h3 className="text-xl sm:text-2xl font-bold text-white">
            {activeTab === 'library'
              ? `${t.sectionLib} (${displayedShows.length})`
              : activeTab === 'favorites'
              ? `${t.sectionFav} (${displayedShows.length})`
              : activeTab === 'top'
              ? t.sectionTop
              : selectedCountry !== 'All'
              ? `${t.countries[selectedCountry]} — ${t.sectionAll}`
              : t.sectionAll}
          </h3>
          <span className="text-xs px-3 py-1 rounded-full bg-white/5 text-slate-300 border border-white/10">
            {displayedShows.length} {t.itemsCount}
          </span>
        </div>

        {/* Empty State */}
        {displayedShows.length === 0 && (
          <div className="text-center py-14 px-4 rounded-3xl bg-white/[0.03] border border-white/10 space-y-3">
            <p className="text-slate-400 text-sm">
              {activeTab === 'library'
                ? t.emptyLib
                : activeTab === 'favorites'
                ? t.emptyFav
                : t.emptySearch}
            </p>
            <button
              onClick={resetAllFilters}
              className="px-4 py-2 rounded-xl bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold cursor-pointer"
            >
              {t.resetFilters}
            </button>
          </div>
        )}

        {/* Cards Grid */}
        {displayedShows.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {displayedShows.map((show) => {
              const liked = isFavorite(show.id);
              const unlocked = isPurchased(show.id);
              const cardTheme = MOOD_THEMES[show.primaryMood] || MOOD_THEMES.All;

              return (
                <div
                  key={show.id}
                  onMouseEnter={() => setHoveredShow(show)}
                  onMouseLeave={() => setHoveredShow(null)}
                  onClick={() => setSelectedShow(show)}
                  className={`group bg-white/[0.03] hover:bg-white/[0.07] rounded-2xl overflow-hidden border border-white/10 ${cardTheme.glow} transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-1`}
                >
                  <div className="relative aspect-[2/3] overflow-hidden bg-slate-900">
                    <img
                      src={show.poster}
                      alt={show.name}
                      onError={handleImageError}
                      className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#06080e] to-transparent" />

                    <button
                      onClick={(e) => toggleFavorite(e, show)}
                      className={`absolute top-2.5 left-2.5 w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md cursor-pointer ${
                        liked ? 'bg-rose-600 text-white' : 'bg-black/50 text-white/80 hover:text-rose-400'
                      }`}
                    >
                      {liked ? '♥' : '♡'}
                    </button>

                    <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-lg bg-black/65 text-amber-400 text-xs font-bold backdrop-blur-md">
                      ★ {show.rating}
                    </span>

                    <div className="absolute bottom-2 left-2.5 right-2.5 flex items-center justify-between gap-1">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-black/75 text-white border border-white/15">
                        {show.countryBadge}
                      </span>
                      <span className="text-[10px] text-slate-300 bg-black/60 px-1.5 py-0.5 rounded">
                        {show.premiered}
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-bold text-sm line-clamp-1 text-white group-hover:text-violet-300">
                        {show.name}
                      </h4>
                      <div className="flex flex-wrap gap-1 mt-1.5">
                        {show.genres.slice(0, 2).map((g) => (
                          <span
                            key={g}
                            className="px-1.5 py-0.5 rounded text-[10px] bg-white/5 text-slate-300"
                          >
                            {t.genres[g] || g}
                          </span>
                        ))}
                      </div>
                      <p className="text-xs text-slate-400 line-clamp-2 mt-1.5 leading-relaxed">
                        {getSummary(show)}
                      </p>
                    </div>

                    <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                      {unlocked ? (
                        <span className="w-full text-center py-1.5 rounded-lg bg-emerald-500/20 text-emerald-400 text-xs font-bold">
                          {t.purchasedBadge}
                        </span>
                      ) : (
                        <>
                          <span className="text-xs font-extrabold text-white">
                            {formatMNT(show.rentPrice)}
                          </span>
                          <button
                            onClick={(e) => openQuickCheckout(e, show)}
                            className="px-2.5 py-1 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-xs font-semibold cursor-pointer"
                          >
                            {t.orderShort}
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>

      {/* Киноны дэлгэрэнгүй цонх */}
      {selectedShow && (
        <div
          onClick={() => setSelectedShow(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative bg-[#0f131f] border border-white/15 rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl"
          >
            <div className="flex flex-col sm:flex-row">
              <img
                src={selectedShow.poster}
                alt={selectedShow.name}
                onError={handleImageError}
                className="sm:w-2/5 aspect-[2/3] sm:aspect-auto object-cover"
              />
              <div className="sm:w-3/5 p-5 sm:p-6 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <span className="text-xs font-bold text-cyan-400">{selectedShow.countryBadge}</span>
                      <h3 className="text-xl font-extrabold text-white">{selectedShow.name}</h3>
                    </div>
                    <button
                      onClick={() => setSelectedShow(null)}
                      className="w-7 h-7 rounded-full bg-white/10 text-slate-300 flex items-center justify-center cursor-pointer"
                    >
                      ✕
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-2.5 text-xs">
                    <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-400 font-bold">
                      ★ {selectedShow.rating}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white/10 text-slate-300">
                      {selectedShow.premiered} {t.year}
                    </span>
                    <span className="px-2 py-0.5 rounded bg-white/10 text-slate-300">
                      {selectedShow.duration}
                    </span>
                    {selectedShow.genres.map((g) => (
                      <span key={g} className="px-2 py-0.5 rounded bg-violet-500/20 text-violet-300">
                        {t.genres[g] || g}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4">
                    <h4 className="text-[11px] uppercase tracking-wider text-cyan-400 font-bold mb-1">
                      {t.synopsisTitle}
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-h-36 overflow-y-auto">
                      {getSummary(selectedShow)}
                    </p>
                  </div>
                </div>

                <div className="mt-5 pt-3 border-t border-white/10 flex items-center gap-2">
                  <button
                    onClick={(e) => toggleFavorite(e, selectedShow)}
                    className={`px-3 py-2 rounded-xl text-sm font-bold cursor-pointer ${
                      isFavorite(selectedShow.id) ? 'bg-rose-600 text-white' : 'bg-white/10 text-white'
                    }`}
                  >
                    {isFavorite(selectedShow.id) ? '♥' : '♡'}
                  </button>

                  {isPurchased(selectedShow.id) ? (
                    <button
                      onClick={() => {
                        setSelectedShow(null);
                        setActiveTab('library');
                      }}
                      className="flex-1 py-2 px-4 rounded-xl bg-emerald-500 text-slate-950 text-sm font-bold cursor-pointer"
                    >
                      {t.watchNowBtn}
                    </button>
                  ) : (
                    <button
                      onClick={(e) => openQuickCheckout(e, selectedShow)}
                      className="flex-1 py-2 px-4 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 text-white text-sm font-bold cursor-pointer"
                    >
                      {t.orderShort} ({formatMNT(selectedShow.rentPrice)})
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Богино төлбөрийн цонх */}
      {checkoutShow && (
        <div
          onClick={() => setCheckoutShow(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-[#111625] border border-white/15 rounded-2xl max-w-sm w-full p-5 shadow-2xl"
          >
            {paidSuccess ? (
              <div className="text-center py-5 space-y-2">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 text-2xl flex items-center justify-center mx-auto">
                  ✓
                </div>
                <p className="font-bold text-white text-base">{t.paidDone}</p>
              </div>
            ) : (
              <form onSubmit={handleQuickPay} className="space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <img
                      src={checkoutShow.poster}
                      alt=""
                      onError={handleImageError}
                      className="w-9 h-12 rounded object-cover shrink-0"
                    />
                    <div className="truncate">
                      <h4 className="font-bold text-sm text-white truncate">{checkoutShow.name}</h4>
                      <span className="text-[11px] text-slate-400">{checkoutShow.countryBadge}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setCheckoutShow(null)}
                    className="w-7 h-7 rounded-full bg-white/10 text-slate-300 text-xs flex items-center justify-center cursor-pointer shrink-0"
                  >
                    ✕
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setPlanType('rent')}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer ${
                      planType === 'rent'
                        ? 'bg-violet-600/25 border-violet-500 text-white'
                        : 'bg-white/5 border-white/10 text-slate-300'
                    }`}
                  >
                    <p className="text-[11px] opacity-80">{t.rentLabel}</p>
                    <p className="text-sm font-extrabold">{formatMNT(checkoutShow.rentPrice)}</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPlanType('buy')}
                    className={`p-2.5 rounded-xl border text-left cursor-pointer ${
                      planType === 'buy'
                        ? 'bg-cyan-500/25 border-cyan-400 text-white'
                        : 'bg-white/5 border-white/10 text-slate-300'
                    }`}
                  >
                    <p className="text-[11px] opacity-80">{t.buyLabel}</p>
                    <p className="text-sm font-extrabold">{formatMNT(checkoutShow.buyPrice)}</p>
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('qpay')}
                    className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      paymentMethod === 'qpay' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300'
                    }`}
                  >
                    {t.qpay}
                  </button>
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                      paymentMethod === 'card' ? 'bg-cyan-500 text-slate-950' : 'text-slate-300'
                    }`}
                  >
                    {t.card}
                  </button>
                </div>

                <button
                  type="submit"
                  disabled={isPaying}
                  className="w-full py-2.5 rounded-xl bg-gradient-to-r from-violet-600 to-fuchsia-600 hover:from-violet-500 hover:to-fuchsia-500 text-white font-bold text-sm cursor-pointer"
                >
                  {isPaying
                    ? t.paying
                    : `${t.payNow} • ${formatMNT(
                        planType === 'rent' ? checkoutShow.rentPrice : checkoutShow.buyPrice
                      )}`}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}