import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  uz: {
    translation: {
      language: {
        label: 'Til',
        uz: 'O\'zbek',
        ru: 'Русский'
      },
      nav: {
        catalog: 'Katalog',
        contacts: 'Aloqa'
      },
      filters: {
        searchLabel: 'Qidirish',
        searchPlaceholder: "Ro‘molchalarni qidirish...",
        colors: 'Ranglar',
        materials: 'Materiallar',
        priceRange: 'Narx oralig‘i',
        min: 'Min',
        max: 'Max',
        newOnly: 'Faqat yangi kelganlar',
        clear: 'Barcha filtrlarni tozalash',
        showResults: 'Natijalarni ko‘rsatish'
      },
      badges: {
        new: 'Yangi',
        popular: 'Ommabop',
        newCollection: 'Yangi kolleksiya'
      },
      product: {
        premiumQuality: 'Premium sifat',
        material: 'Material',
        color: 'Rang',
        details: 'Tafsilotlar',
        placeOrder: 'Buyurtma berish',
        purchaseScarf: 'Ro‘mol sotib olish',
        inquiry: 'So‘rov',
        messageTelegram: 'Telegramda yozish',
        callDirectly: 'To‘g‘ridan-to‘g‘ri qo‘ng‘iroq',
        adminSupportTitle: 'Administrator yordami',
        adminSupportQuote: '"Sizning imijingizni chiroyli qilishga yordam beramiz."',
        notFound: 'Mahsulot topilmadi',
        backToCatalog: 'Katalogga qaytish'
      },
      contacts: {
        title: 'Aloqa',
        subtitle: 'Mukammal ro‘molni tanlashda doimo yordam beramiz.',
        telegram: 'Telegram',
        phone: 'Telefon',
        workingHours: 'Ish vaqti',
        mondaySunday: 'Dushanba — Yakshanba',
        showroom: 'Shourum',
        location: 'Toshkent, O‘zbekiston',
        address: 'Amir Temur shoh ko‘ch., 10',
        followUs: 'Bizni kuzating'
      },
      colors: {
        Gold: 'Oltin',
        Emerald: 'Zumrad',
        Ruby: 'Yoqut',
        Black: 'Qora',
        Cream: 'Krem',
        Navy: 'To‘q ko‘k',
        Silver: 'Kumush',
        Peach: 'Shaftoli',
        Lavender: 'Lavanda',
        Mocca: 'Mokko'
      },
      materials: {
        Silk: 'Ipak',
        Chiffon: 'Shifon',
        Satin: 'Atlas',
        Cotton: 'Paxta',
        Wool: 'Jun',
        Viscose: 'Viskoz',
        Jersey: 'Jersi'
      },
      products: {
        '1': {
          name: 'Klassik oltin ipak ro‘mol',
          description: 'Har qanday obrazga hasham qo‘shadigan premium oltin ipak ro‘mol. Nafis va yengil.'
        },
        '2': {
          name: 'Zumrad shifon ro‘mol',
          description: 'Chuqur zumrad rangdagi nafas oladigan shifon. Kundalik kiyish uchun juda mos.'
        },
        '3': {
          name: 'Yoqut rangli atlas hijob',
          description: 'Yorqin yoqut rangdagi yaltiroq atlas. Silliq tuzilma va chiroyli tushishi.'
        },
        '4': {
          name: 'Tungi qora paxta ro‘mol',
          description: 'Asosiy qora paxta ro‘mol. Kundalik foydalanish uchun bardoshli va qulay.'
        },
        '5': {
          name: 'Krem marvaridli ipak',
          description: 'Yengil marvarid yaltirashi bilan eksklyuziv krem ipak. Maxsus tadbirlar uchun ideal.'
        },
        '6': {
          name: 'To‘q ko‘k viskoz ro‘mol',
          description: 'Chuqur to‘q ko‘k rangdagi yumshoq viskoz. Yengil va har xil uslubga mos.'
        },
        '7': {
          name: 'Kumush metallik shifon',
          description: 'Nozik metallik iplar bilan zamonaviy kumush shifon. Zamonaviy va shinam.'
        },
        '8': {
          name: 'Shaftoli rangli paxta ro‘mol',
          description: 'Yangi va muloyim ko‘rinish uchun yumshoq shaftoli paxta. Kun bo‘yi qulay.'
        },
        '9': {
          name: 'Lavanda jersi “Orzu”',
          description: 'Tinchlantiruvchi lavanda rangdagi cho‘ziluvchan jersi. Band kunlar uchun ideal.'
        },
        '10': {
          name: 'Mokko atlas kvadrat ro‘mol',
          description: 'To‘q mokko rangdagi atlas. Turli uslubda bog‘lash uchun katta kvadrat format.'
        },
        '11': {
          name: 'Teksturalangan krem jun',
          description: 'Kuz va qish uchun issiq va shinam jun ro‘mol. Teksturalangan to‘qima.'
        },
        '12': {
          name: 'Chuqur zumrad viskoz',
          description: 'Chuqur o‘rmon-yashil rangdagi ipakdek yumshoq sifatli viskoz.'
        },
        '13': {
          name: 'Osmon rangli ipak',
          description: 'Sokin osmonrangdagi yengil premium ipak.'
        },
        '14': {
          name: '“Oltin soat” shifon',
          description: 'Quyosh botishi yog‘dusini aks ettiradi. Yengil, havodor va nafis.'
        },
        '15': {
          name: '“Oniks” qora atlas',
          description: 'Tantanali obrazlar uchun mukammal aksessuar. Premium yaltirashli chuqur qora.'
        },
        '16': {
          name: 'Atirgul‑shaftoli rangli shifon',
          description: 'Yumshoq shifondagi nozik atirgul‑shaftoli rangi. Ayollarga xos va nafis.'
        },
        '17': {
          name: 'Kumush‑kulrang jersi',
          description: 'Zamonaviy kulrang jersi. Nafas oladi va ignasiz ham joyida turadi.'
        },
        '18': {
          name: 'Tungi to‘q ko‘k paxta',
          description: 'Bardoshli to‘q ko‘k paxta. Har bir garderob uchun asosiy.'
        },
        '19': {
          name: 'Yoqut qizil jun',
          description: 'Sovuq kunlar uchun yorqin qizil jun. Yumshoq va issiq.'
        },
        '20': {
          name: 'Krem‑mokko shifon',
          description: 'Mukammal neytral variant. Yengil shifondagi universal mokko rangi.'
        }
      },
      telegram: {
        message: 'Assalomu alaykum! Buyurtma bermoqchiman: {{product}}'
      },
      common: {
        logoAlt: 'Logo',
        toggleTheme: 'Rang rejimini o‘zgartirish',
        toggleLanguage: 'Tilni o‘zgartirish'
      }
    }
  },
  ru: {
    translation: {
      language: {
        label: 'Язык',
        uz: 'O\'zbek',
        ru: 'Русский'
      },
      nav: {
        catalog: 'Каталог',
        contacts: 'Контакты'
      },
      filters: {
        searchLabel: 'Поиск',
        searchPlaceholder: 'Искать платки...',
        colors: 'Цвета',
        materials: 'Материалы',
        priceRange: 'Диапазон цены',
        min: 'Мин',
        max: 'Макс',
        newOnly: 'Только новинки',
        clear: 'Сбросить фильтры',
        showResults: 'Показать результаты'
      },
      badges: {
        new: 'Новинка',
        popular: 'Популярное',
        newCollection: 'Новая коллекция'
      },
      product: {
        premiumQuality: 'Премиум качество',
        material: 'Материал',
        color: 'Цвет',
        details: 'Описание',
        placeOrder: 'Оформить заказ',
        purchaseScarf: 'Купить платок',
        inquiry: 'Запрос',
        messageTelegram: 'Написать в Telegram',
        callDirectly: 'Позвонить',
        adminSupportTitle: 'Поддержка администратора',
        adminSupportQuote: '"Мы поможем подобрать ваш стиль."',
        notFound: 'Товар не найден',
        backToCatalog: 'Вернуться в каталог'
      },
      contacts: {
        title: 'Контакты',
        subtitle: 'Мы всегда готовы помочь выбрать идеальный платок.',
        telegram: 'Telegram',
        phone: 'Телефон',
        workingHours: 'Время работы',
        mondaySunday: 'Понедельник — Воскресенье',
        showroom: 'Шоурум',
        location: 'Ташкент, Узбекистан',
        address: 'проспект Амир Темур, 10',
        followUs: 'Мы в соцсетях'
      },
      colors: {
        Gold: 'Золотой',
        Emerald: 'Изумрудный',
        Ruby: 'Рубиновый',
        Black: 'Черный',
        Cream: 'Кремовый',
        Navy: 'Темно-синий',
        Silver: 'Серебристый',
        Peach: 'Персиковый',
        Lavender: 'Лавандовый',
        Mocca: 'Мокко'
      },
      materials: {
        Silk: 'Шелк',
        Chiffon: 'Шифон',
        Satin: 'Атлас',
        Cotton: 'Хлопок',
        Wool: 'Шерсть',
        Viscose: 'Вискоза',
        Jersey: 'Джерси'
      },
      products: {
        '1': {
          name: 'Классический золотой шелковый платок',
          description: 'Премиальный золотой шелковый платок, добавляющий роскошь любому образу. Элегантный и легкий.'
        },
        '2': {
          name: 'Изумрудный шифоновый платок',
          description: 'Дышащий шифон насыщенного изумрудного оттенка. Идеален для повседневной носки.'
        },
        '3': {
          name: 'Рубиновый атласный хиджаб',
          description: 'Глянцевая атласная фактура насыщенного рубинового цвета. Гладкая текстура и красивое падение.'
        },
        '4': {
          name: 'Полночный черный хлопковый платок',
          description: 'Базовый черный хлопковый платок. Высокая износостойкость и комфорт для ежедневного использования.'
        },
        '5': {
          name: 'Кремовый жемчужный шелк',
          description: 'Эксклюзивный кремовый шелк с легким перламутровым сиянием. Идеален для особых случаев.'
        },
        '6': {
          name: 'Темно-синий вискозный платок',
          description: 'Мягкая вискоза глубокого темно-синего оттенка. Легкая и универсальная.'
        },
        '7': {
          name: 'Серебристый металлик шифон',
          description: 'Современный серебристый шифон с тонкими металлизированными нитями. Стильно и эффектно.'
        },
        '8': {
          name: 'Персиковый хлопковый платок',
          description: 'Мягкий персиковый хлопок для свежего и нежного образа. Комфортен весь день.'
        },
        '9': {
          name: 'Лавандовый джерси «Мечта»',
          description: 'Эластичный джерси спокойного лавандового оттенка. Идеально для активных дней.'
        },
        '10': {
          name: 'Атласный платок «Мокко» (квадрат)',
          description: 'Насыщенный мокко-цветной атлас. Большой квадратный формат для разных способов завязывания.'
        },
        '11': {
          name: 'Текстурная кремовая шерсть',
          description: 'Теплый и уютный шерстяной платок для осени и зимы. Текстурное плетение.'
        },
        '12': {
          name: 'Глубокий изумрудный вискоз',
          description: 'Качественная вискоза с шелковистым ощущением в глубоком лесном зеленом.'
        },
        '13': {
          name: 'Небесно-голубой шелк',
          description: 'Легкий премиальный шелк спокойного небесно‑голубого оттенка.'
        },
        '14': {
          name: 'Шифон «Золотой час»',
          description: 'Передает сияние заката. Легкий, воздушный и элегантный.'
        },
        '15': {
          name: 'Черный атлас «Оникс»',
          description: 'Идеальный аксессуар для торжественных образов. Глубокий черный с премиальным блеском.'
        },
        '16': {
          name: 'Розово‑персиковый шифон',
          description: 'Нежный розово‑персиковый оттенок в мягком шифоне. Женственно и изящно.'
        },
        '17': {
          name: 'Серебристо‑серый джерси',
          description: 'Современный серый джерси. Дышащий материал и держится без булавок.'
        },
        '18': {
          name: 'Темно-синий ночной хлопок',
          description: 'Прочный темно‑синий хлопок. Базовый элемент гардероба.'
        },
        '19': {
          name: 'Рубиново‑красная шерсть',
          description: 'Яркая красная шерсть для холодных дней. Мягкая и теплая.'
        },
        '20': {
          name: 'Кремово‑мокко шифон',
          description: 'Идеальный нейтральный вариант. Универсальный оттенок мокко в легком шифоне.'
        }
      },
      telegram: {
        message: 'Здравствуйте! Хочу заказать: {{product}}'
      },
      common: {
        logoAlt: 'Логотип',
        toggleTheme: 'Переключить тему',
        toggleLanguage: 'Переключить язык'
      }
    }
  }
};

const isBrowser = typeof window !== 'undefined';
const savedLanguage = isBrowser ? localStorage.getItem('language') : null;
const initialLanguage = savedLanguage === 'uz' || savedLanguage === 'ru' ? savedLanguage : 'uz';

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: initialLanguage,
    fallbackLng: 'uz',
    supportedLngs: ['uz', 'ru'],
    interpolation: { escapeValue: false },
    returnNull: false
  });

if (isBrowser) {
  const setHtmlLang = (lng: string) => {
    document.documentElement.lang = lng;
  };

  setHtmlLang(initialLanguage);

  i18n.on('languageChanged', (lng) => {
    if (lng === 'uz' || lng === 'ru') {
      localStorage.setItem('language', lng);
      setHtmlLang(lng);
    }
  });
}

export default i18n;
