const countries = [
  // Европа (44)
  { name: "Россия", code: "ru", capital: "Москва", continent: "Европа" },
  { name: "Германия", code: "de", capital: "Берлин", continent: "Европа" },
  { name: "Франция", code: "fr", capital: "Париж", continent: "Европа" },
  { name: "Италия", code: "it", capital: "Рим", continent: "Европа" },
  { name: "Испания", code: "es", capital: "Мадрид", continent: "Европа" },
  { name: "Португалия", code: "pt", capital: "Лиссабон", continent: "Европа" },
  { name: "Великобритания", code: "gb", capital: "Лондон", continent: "Европа" },
  { name: "Ирландия", code: "ie", capital: "Дублин", continent: "Европа" },
  { name: "Польша", code: "pl", capital: "Варшава", continent: "Европа" },
  { name: "Украина", code: "ua", capital: "Киев", continent: "Европа" },
  { name: "Беларусь", code: "by", capital: "Минск", continent: "Европа" },
  { name: "Швеция", code: "se", capital: "Стокгольм", continent: "Европа" },
  { name: "Норвегия", code: "no", capital: "Осло", continent: "Европа" },
  { name: "Финляндия", code: "fi", capital: "Хельсинки", continent: "Европа" },
  { name: "Дания", code: "dk", capital: "Копенгаген", continent: "Европа" },
  { name: "Исландия", code: "is", capital: "Рейкьявик", continent: "Европа" },
  { name: "Нидерланды", code: "nl", capital: "Амстердам", continent: "Европа" },
  { name: "Бельгия", code: "be", capital: "Брюссель", continent: "Европа" },
  { name: "Люксембург", code: "lu", capital: "Люксембург", continent: "Европа" },
  { name: "Швейцария", code: "ch", capital: "Берн", continent: "Европа" },
  { name: "Австрия", code: "at", capital: "Вена", continent: "Европа" },
  { name: "Чехия", code: "cz", capital: "Прага", continent: "Европа" },
  { name: "Словакия", code: "sk", capital: "Братислава", continent: "Европа" },
  { name: "Венгрия", code: "hu", capital: "Будапешт", continent: "Европа" },
  { name: "Румыния", code: "ro", capital: "Бухарест", continent: "Европа" },
  { name: "Болгария", code: "bg", capital: "София", continent: "Европа" },
  { name: "Греция", code: "gr", capital: "Афины", continent: "Европа" },
  { name: "Сербия", code: "rs", capital: "Белград", continent: "Европа" },
  { name: "Хорватия", code: "hr", capital: "Загреб", continent: "Европа" },
  { name: "Словения", code: "si", capital: "Любляна", continent: "Европа" },
  { name: "Босния и Герцеговина", code: "ba", capital: "Сараево", continent: "Европа" },
  { name: "Черногория", code: "me", capital: "Подгорица", continent: "Европа" },
  { name: "Северная Македония", code: "mk", capital: "Скопье", continent: "Европа" },
  { name: "Албания", code: "al", capital: "Тирана", continent: "Европа" },
  { name: "Молдова", code: "md", capital: "Кишинёв", continent: "Европа" },
  { name: "Литва", code: "lt", capital: "Вильнюс", continent: "Европа" },
  { name: "Латвия", code: "lv", capital: "Рига", continent: "Европа" },
  { name: "Эстония", code: "ee", capital: "Таллин", continent: "Европа" },
  { name: "Мальта", code: "mt", capital: "Валлетта", continent: "Европа" },
  { name: "Кипр", code: "cy", capital: "Никосия", continent: "Европа" },
  { name: "Андорра", code: "ad", capital: "Андорра-ла-Велья", continent: "Европа" },
  { name: "Монако", code: "mc", capital: "Монако", continent: "Европа" },
  { name: "Сан-Марино", code: "sm", capital: "Сан-Марино", continent: "Европа" },
  { name: "Лихтенштейн", code: "li", capital: "Вадуц", continent: "Европа" },

  // Азия (48)
  { name: "Япония", code: "jp", capital: "Токио", continent: "Азия" },
  { name: "Китай", code: "cn", capital: "Пекин", continent: "Азия" },
  { name: "Южная Корея", code: "kr", capital: "Сеул", continent: "Азия" },
  { name: "Северная Корея", code: "kp", capital: "Пхеньян", continent: "Азия" },
  { name: "Монголия", code: "mn", capital: "Улан-Батор", continent: "Азия" },
  { name: "Индия", code: "in", capital: "Нью-Дели", continent: "Азия" },
  { name: "Пакистан", code: "pk", capital: "Исламабад", continent: "Азия" },
  { name: "Бангладеш", code: "bd", capital: "Дакка", continent: "Азия" },
  { name: "Шри-Ланка", code: "lk", capital: "Шри-Джаяварденепура-Котте", continent: "Азия" },
  { name: "Непал", code: "np", capital: "Катманду", continent: "Азия" },
  { name: "Бутан", code: "bt", capital: "Тхимпху", continent: "Азия" },
  { name: "Мальдивы", code: "mv", capital: "Мале", continent: "Азия" },
  { name: "Афганистан", code: "af", capital: "Кабул", continent: "Азия" },
  { name: "Казахстан", code: "kz", capital: "Астана", continent: "Азия" },
  { name: "Узбекистан", code: "uz", capital: "Ташкент", continent: "Азия" },
  { name: "Кыргызстан", code: "kg", capital: "Бишкек", continent: "Азия" },
  { name: "Таджикистан", code: "tj", capital: "Душанбе", continent: "Азия" },
  { name: "Туркменистан", code: "tm", capital: "Ашхабад", continent: "Азия" },
  { name: "Турция", code: "tr", capital: "Анкара", continent: "Азия" },
  { name: "Азербайджан", code: "az", capital: "Баку", continent: "Азия" },
  { name: "Армения", code: "am", capital: "Ереван", continent: "Азия" },
  { name: "Грузия", code: "ge", capital: "Тбилиси", continent: "Азия" },
  { name: "Иран", code: "ir", capital: "Тегеран", continent: "Азия" },
  { name: "Ирак", code: "iq", capital: "Багдад", continent: "Азия" },
  { name: "Сирия", code: "sy", capital: "Дамаск", continent: "Азия" },
  { name: "Ливан", code: "lb", capital: "Бейрут", continent: "Азия" },
  { name: "Иордания", code: "jo", capital: "Амман", continent: "Азия" },
  { name: "Израиль", code: "il", capital: "Иерусалим", continent: "Азия" },
  { name: "Палестина", code: "ps", capital: "Рамалла", continent: "Азия" },
  { name: "Саудовская Аравия", code: "sa", capital: "Эр-Рияд", continent: "Азия" },
  { name: "ОАЭ", code: "ae", capital: "Абу-Даби", continent: "Азия" },
  { name: "Катар", code: "qa", capital: "Доха", continent: "Азия" },
  { name: "Кувейт", code: "kw", capital: "Эль-Кувейт", continent: "Азия" },
  { name: "Бахрейн", code: "bh", capital: "Манама", continent: "Азия" },
  { name: "Оман", code: "om", capital: "Маскат", continent: "Азия" },
  { name: "Йемен", code: "ye", capital: "Сана", continent: "Азия" },
  { name: "Таиланд", code: "th", capital: "Бангкок", continent: "Азия" },
  { name: "Вьетнам", code: "vn", capital: "Ханой", continent: "Азия" },
  { name: "Мьянма", code: "mm", capital: "Нейпьидо", continent: "Азия" },
  { name: "Лаос", code: "la", capital: "Вьентьян", continent: "Азия" },
  { name: "Камбоджа", code: "kh", capital: "Пномпень", continent: "Азия" },
  { name: "Малайзия", code: "my", capital: "Куала-Лумпур", continent: "Азия" },
  { name: "Сингапур", code: "sg", capital: "Сингапур", continent: "Азия" },
  { name: "Бруней", code: "bn", capital: "Бандар-Сери-Бегаван", continent: "Азия" },
  { name: "Индонезия", code: "id", capital: "Джакарта", continent: "Азия" },
  { name: "Филиппины", code: "ph", capital: "Манила", continent: "Азия" },
  { name: "Восточный Тимор", code: "tl", capital: "Дили", continent: "Азия" },
  { name: "Тайвань", code: "tw", capital: "Тайбэй", continent: "Азия" },

  // Америка (35)
  { name: "США", code: "us", capital: "Вашингтон", continent: "Америка" },
  { name: "Канада", code: "ca", capital: "Оттава", continent: "Америка" },
  { name: "Мексика", code: "mx", capital: "Мехико", continent: "Америка" },
  { name: "Гватемала", code: "gt", capital: "Гватемала", continent: "Америка" },
  { name: "Белиз", code: "bz", capital: "Бельмопан", continent: "Америка" },
  { name: "Гондурас", code: "hn", capital: "Тегусигальпа", continent: "Америка" },
  { name: "Сальвадор", code: "sv", capital: "Сан-Сальвадор", continent: "Америка" },
  { name: "Никарагуа", code: "ni", capital: "Манагуа", continent: "Америка" },
  { name: "Коста-Рика", code: "cr", capital: "Сан-Хосе", continent: "Америка" },
  { name: "Панама", code: "pa", capital: "Панама", continent: "Америка" },
  { name: "Куба", code: "cu", capital: "Гавана", continent: "Америка" },
  { name: "Ямайка", code: "jm", capital: "Кингстон", continent: "Америка" },
  { name: "Гаити", code: "ht", capital: "Порт-о-Пренс", continent: "Америка" },
  { name: "Доминиканская Республика", code: "do", capital: "Санто-Доминго", continent: "Америка" },
  { name: "Багамы", code: "bs", capital: "Нассау", continent: "Америка" },
  { name: "Барбадос", code: "bb", capital: "Бриджтаун", continent: "Америка" },
  { name: "Тринидад и Тобаго", code: "tt", capital: "Порт-оф-Спейн", continent: "Америка" },
  { name: "Сент-Люсия", code: "lc", capital: "Кастри", continent: "Америка" },
  { name: "Гренада", code: "gd", capital: "Сент-Джорджес", continent: "Америка" },
  { name: "Сент-Винсент и Гренадины", code: "vc", capital: "Кингстаун", continent: "Америка" },
  { name: "Антигуа и Барбуда", code: "ag", capital: "Сент-Джонс", continent: "Америка" },
  { name: "Доминика", code: "dm", capital: "Розо", continent: "Америка" },
  { name: "Сент-Китс и Невис", code: "kn", capital: "Бастер", continent: "Америка" },
  { name: "Бразилия", code: "br", capital: "Бразилиа", continent: "Америка" },
  { name: "Аргентина", code: "ar", capital: "Буэнос-Айрес", continent: "Америка" },
  { name: "Чили", code: "cl", capital: "Сантьяго", continent: "Америка" },
  { name: "Колумбия", code: "co", capital: "Богота", continent: "Америка" },
  { name: "Перу", code: "pe", capital: "Лима", continent: "Америка" },
  { name: "Венесуэла", code: "ve", capital: "Каракас", continent: "Америка" },
  { name: "Эквадор", code: "ec", capital: "Кито", continent: "Америка" },
  { name: "Боливия", code: "bo", capital: "Сукре", continent: "Америка" },
  { name: "Парагвай", code: "py", capital: "Асунсьон", continent: "Америка" },
  { name: "Уругвай", code: "uy", capital: "Монтевидео", continent: "Америка" },
  { name: "Гайана", code: "gy", capital: "Джорджтаун", continent: "Америка" },
  { name: "Суринам", code: "sr", capital: "Парамарибо", continent: "Америка" },

  // Африка (54)
  { name: "Египет", code: "eg", capital: "Каир", continent: "Африка" },
  { name: "Ливия", code: "ly", capital: "Триполи", continent: "Африка" },
  { name: "Тунис", code: "tn", capital: "Тунис", continent: "Африка" },
  { name: "Алжир", code: "dz", capital: "Алжир", continent: "Африка" },
  { name: "Марокко", code: "ma", capital: "Рабат", continent: "Африка" },
  { name: "Судан", code: "sd", capital: "Хартум", continent: "Африка" },
  { name: "Южный Судан", code: "ss", capital: "Джуба", continent: "Африка" },
  { name: "Эфиопия", code: "et", capital: "Аддис-Абеба", continent: "Африка" },
  { name: "Эритрея", code: "er", capital: "Асмэра", continent: "Африка" },
  { name: "Джибути", code: "dj", capital: "Джибути", continent: "Африка" },
  { name: "Сомали", code: "so", capital: "Могадишо", continent: "Африка" },
  { name: "Кения", code: "ke", capital: "Найроби", continent: "Африка" },
  { name: "Уганда", code: "ug", capital: "Кампала", continent: "Африка" },
  { name: "Танзания", code: "tz", capital: "Додома", continent: "Африка" },
  { name: "Руанда", code: "rw", capital: "Кигали", continent: "Африка" },
  { name: "Бурунди", code: "bi", capital: "Гитега", continent: "Африка" },
  { name: "ЮАР", code: "za", capital: "Претория", continent: "Африка" },
  { name: "Намибия", code: "na", capital: "Виндхук", continent: "Африка" },
  { name: "Ботсвана", code: "bw", capital: "Габороне", continent: "Африка" },
  { name: "Зимбабве", code: "zw", capital: "Хараре", continent: "Африка" },
  { name: "Замбия", code: "zm", capital: "Лусака", continent: "Африка" },
  { name: "Малави", code: "mw", capital: "Лилонгве", continent: "Африка" },
  { name: "Мозамбик", code: "mz", capital: "Мапуту", continent: "Африка" },
  { name: "Мадагаскар", code: "mg", capital: "Антананариву", continent: "Африка" },
  { name: "Ангола", code: "ao", capital: "Луанда", continent: "Африка" },
  { name: "Лесото", code: "ls", capital: "Масеру", continent: "Африка" },
  { name: "Эсватини", code: "sz", capital: "Мбабане", continent: "Африка" },
  { name: "Нигерия", code: "ng", capital: "Абуджа", continent: "Африка" },
  { name: "Гана", code: "gh", capital: "Аккра", continent: "Африка" },
  { name: "Кот-д'Ивуар", code: "ci", capital: "Ямусукро", continent: "Африка" },
  { name: "Сенегал", code: "sn", capital: "Дакар", continent: "Африка" },
  { name: "Мали", code: "ml", capital: "Бамако", continent: "Африка" },
  { name: "Нигер", code: "ne", capital: "Ниамей", continent: "Африка" },
  { name: "Чад", code: "td", capital: "Нджамена", continent: "Африка" },
  { name: "Буркина-Фасо", code: "bf", capital: "Уагадугу", continent: "Африка" },
  { name: "Бенин", code: "bj", capital: "Порто-Ново", continent: "Африка" },
  { name: "Того", code: "tg", capital: "Ломе", continent: "Африка" },
  { name: "Гвинея", code: "gn", capital: "Конакри", continent: "Африка" },
  { name: "Гвинея-Бисау", code: "gw", capital: "Бисау", continent: "Африка" },
  { name: "Сьерра-Леоне", code: "sl", capital: "Фритаун", continent: "Африка" },
  { name: "Либерия", code: "lr", capital: "Монровия", continent: "Африка" },
  { name: "Гамбия", code: "gm", capital: "Банжул", continent: "Африка" },
  { name: "Мавритания", code: "mr", capital: "Нуакшот", continent: "Африка" },
  { name: "Кабо-Верде", code: "cv", capital: "Прая", continent: "Африка" },
  { name: "Камерун", code: "cm", capital: "Яунде", continent: "Африка" },
  { name: "ЦАР", code: "cf", capital: "Банги", continent: "Африка" },
  { name: "Экваториальная Гвинея", code: "gq", capital: "Малабо", continent: "Африка" },
  { name: "Габон", code: "ga", capital: "Либревиль", continent: "Африка" },
  { name: "Республика Конго", code: "cg", capital: "Браззавиль", continent: "Африка" },
  { name: "ДР Конго", code: "cd", capital: "Киншаса", continent: "Африка" },
  { name: "Сан-Томе и Принсипи", code: "st", capital: "Сан-Томе", continent: "Африка" },
  { name: "Сейшельские Острова", code: "sc", capital: "Виктория", continent: "Африка" },
  { name: "Маврикий", code: "mu", capital: "Порт-Луи", continent: "Африка" },
  { name: "Коморы", code: "km", capital: "Морони", continent: "Африка" },

  // Океания (14)
  { name: "Австралия", code: "au", capital: "Канберра", continent: "Океания" },
  { name: "Новая Зеландия", code: "nz", capital: "Веллингтон", continent: "Океания" },
  { name: "Папуа — Новая Гвинея", code: "pg", capital: "Порт-Морсби", continent: "Океания" },
  { name: "Фиджи", code: "fj", capital: "Сува", continent: "Океания" },
  { name: "Соломоновы Острова", code: "sb", capital: "Хониара", continent: "Океания" },
  { name: "Вануату", code: "vu", capital: "Порт-Вила", continent: "Океания" },
  { name: "Самоа", code: "ws", capital: "Апиа", continent: "Океания" },
  { name: "Тонга", code: "to", capital: "Нукуалофа", continent: "Океания" },
  { name: "Кирибати", code: "ki", capital: "Южная Тарава", continent: "Океания" },
  { name: "Микронезия", code: "fm", capital: "Паликир", continent: "Океания" },
  { name: "Маршалловы Острова", code: "mh", capital: "Маджуро", continent: "Океания" },
  { name: "Палау", code: "pw", capital: "Нгерулмуд", continent: "Океания" },
  { name: "Науру", code: "nr", capital: "Ярен", continent: "Океания" },
  { name: "Тувалу", code: "tv", capital: "Фунафути", continent: "Океания" }
];

// Режим «Острова и регионы»
const trickyFlags = [
  {
    name: "Остров Мэн",
    img: "images/isle_of_man.png",
    fact: "Традиционный трискелион («три бегущие ноги») на красном фоне."
  },
  {
    name: "Сицилия",
    img: "images/sicily.png",
    fact: "Жёлто-красное полотнище с трискелионом и головой Медузы в центре."
  },
  {
    name: "Гибралтар",
    img: "images/gibraltar.png",
    fact: "Бело-красный флаг с изображением красного замка и подвешенного ключа."
  },
  {
    name: "Гренландия",
    img: "images/greenland.png",
    fact: "Две горизонтальные полосы и смещённый круг, напоминающий солнце или айсберг."
  }
];

// Исторические флаги (включая Цинскую империю и локальные файлы из images/)
const historicalFlags = [
  {
    name: "Цинская империя (1889–1912)",
    img: "images/qing.png",
    fact: "Жёлтое полотнище с лазурным драконом — знаменитый императорский флаг династии Цин."
  },
  {
    name: "США (1777–1795)",
    img: "images/us13.png",
    fact: "13 звёзд на синем поле символизировали первые 13 штатов, образовавших США."
  },
  {
    name: "Канада (1957–1965)",
    img: "images/canada1957.png",
    fact: "Красный торговый флаг с гербом использовался до принятия современного флага с кленовым листом в 1965 году."
  },
  {
    name: "Испания (1785–1873)",
    img: "images/spain1785.png",
    fact: "Введён королём Карлом III, чтобы испанские корабли было легче отличать на море издалека."
  },
  {
    name: "Вторая Испанская республика (1931–1939)",
    img: "images/spain1931.webp",
    fact: "Нижняя красная полоса была заменена на фиолетовую — традиционный цвет королевства Леон."
  },
  {
    name: "Австро-Венгрия (1869–1918)",
    img: "images/austria_hungary.webp",
    fact: "Гражданский флаг двуединой монархии сочетал красно-бело-красные и красно-бело-зелёные полосы."
  },
  {
    name: "Германская империя (1871–1918)",
    img: "images/german_empire.webp",
    fact: "Чёрно-бело-красный триколор объединил цвета Пруссии и торговых городов Ганзейского союза."
  },
  {
    name: "Нацистская Германия (1935–1945)",
    img: "images/germany1939.webp",
    fact: "Государственный флаг периода Третьего рейха, введённый после законов 1935 года."
  },
  {
    name: "Речь Посполитая (1569–1795)",
    img: "images/polish_lithuanian.png",
    fact: "В эпоху Речи Посполитой чаще использовались шляхетские и воеводские хоругви, а также королевские штандарты."
  },
  {
    name: "Российская империя (1858–1896)",
    img: "images/russian_empire.jpg",
    fact: "Чёрно-жёлто-белый флаг был утверждён в 1858 году как гербовый для торжественных случаев."
  },
  {
    name: "СССР (1923–1955)",
    img: "images/ussr1923.webp",
    fact: "Красное полотнище с золотыми серпом и молотом и красной звездой над ними в ранней редакции."
  },
  {
    name: "Японская империя (1870–1947)",
    img: "images/japan_empire.webp",
    fact: "Вариант с расходящимися лучами широко ассоциируется с военно-морскими силами Японской империи."
  },
  {
    name: "Франция (1790–1794)",
    img: "images/france1790.png",
    fact: "Сине-бело-красный триколор появился в период Великой французской революции и стал образцом для множества других флагов."
  },
  {
    name: "Бразильская империя (1822–1889)",
    img: "images/brazil_empire.webp",
    fact: "Зелёный ромб на жёлтом поле с имперским гербом использовался до провозглашения республики в 1889 году."
  },
  {
    name: "Югославия (1946–1992)",
    img: "images/yugoslavia.webp",
    fact: "Сине-бело-красный горизонтальный триколор с красной звездой в центре символизировал единство южнославянских народов."
  },
  {
    name: "Османская империя (1517–1844)",
    img: "images/ottoman.png",
    fact: "Ранний период закрепления полумесяца и звезды на знамёнах Османской империи до реформ XIX века."
  },
  {
    name: "Королевство Италия (1861–1946)",
    img: "images/italy1861.webp",
    fact: "Зелёно-бело-красный триколор дополнялся щитом Савойской династии в центре."
  },
  {
    name: "Португальское королевство (1830–1910)",
    img: "images/portugal1830.webp",
    fact: "Бело-голубой флаг использовался до свержения монархии и перехода к красно-зелёному флагу в 1910 году."
  },
  {
    name: "Франция Новая (1376 — XVII век)",
    img: "images/france.png",
    fact: "Синее полотнище с золотыми лилиями (флёр-де-лис) — классический королевский символ Франции эпохи Валуа и ранних Бурбонов."
  },
  {
    name: "Шведско-норвежская уния (1844–1905)",
    img: "images/sweden_norway.webp",
    fact: "В унии использовались особые флаги обеих стран с комбинированным знаком унии в крыже."
  }
];