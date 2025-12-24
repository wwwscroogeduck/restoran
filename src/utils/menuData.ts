export interface MenuItem {
  id: string
  name: string
  category: string
  price: string
  weight: string
  description: string
  ingredients?: string[] // Ингредиенты, которые можно убрать
}

export const getAllMenuItems = (): MenuItem[] => {
  return [
    { id: 'salad-1', name: 'Caprese', category: 'Салаты', price: '800', weight: '250 г', description: 'Салат из свежих томатов, моцареллы и базилика, заправленный оливковым маслом', ingredients: ['Томаты', 'Моцарелла', 'Базилик', 'Оливковое масло'] },
    { id: 'salad-2', name: 'Insalata di rucola', category: 'Салаты', price: '750', weight: '200 г', description: 'Свежий салат из рукколы с пармезаном, вялеными томатами и бальзамическим уксусом', ingredients: ['Руккола', 'Пармезан', 'Вяленые томаты', 'Бальзамический уксус'] },
    { id: 'salad-3', name: 'Insalata mista', category: 'Салаты', price: '650', weight: '280 г', description: 'Смешанный салат из свежих овощей с оливковым маслом и лимонным соком', ingredients: ['Салат', 'Помидоры', 'Огурцы', 'Перец', 'Лук'] },
    { id: 'salad-4', name: 'Insalata di mare', category: 'Салаты', price: '1200', weight: '300 г', description: 'Салат из морепродуктов с оливками, лимоном и свежей зеленью', ingredients: ['Креветки', 'Кальмары', 'Оливки', 'Лимон', 'Зелень'] },
    
    { id: 'pizza-1', name: 'Pizza con mortadella', category: 'Пицца', price: '1200', weight: '350 г', description: 'Пицца с изысканным сочетанием сливочного сыра, нежной колбасы и хрустящих орехов', ingredients: ['Тесто', 'Сливочный сыр', 'Мортаделла', 'Орехи'] },
    { id: 'pizza-2', name: 'Pizza Margherita', category: 'Пицца', price: '900', weight: '350 г', description: 'Классическая пицца с томатным соусом, моцареллой и свежим базиликом', ingredients: ['Тесто', 'Томатный соус', 'Моцарелла', 'Базилик'] },
    { id: 'pizza-3', name: 'Pizza Quattro Stagioni', category: 'Пицца', price: '1400', weight: '380 г', description: 'Пицца четыре сезона с артишоками, грибами, ветчиной и оливками', ingredients: ['Тесто', 'Томатный соус', 'Артишоки', 'Грибы', 'Ветчина', 'Оливки'] },
    { id: 'pizza-4', name: 'Pizza Prosciutto e Funghi', category: 'Пицца', price: '1300', weight: '360 г', description: 'Пицца с ветчиной и шампиньонами на нежном тесте', ingredients: ['Тесто', 'Томатный соус', 'Моцарелла', 'Ветчина', 'Шампиньоны'] },
    { id: 'pizza-5', name: 'Pizza Diavola', category: 'Пицца', price: '1350', weight: '370 г', description: 'Острая пицца с салями, перцем чили и моцареллой', ingredients: ['Тесто', 'Томатный соус', 'Моцарелла', 'Салями', 'Перец чили'] },
    
    { id: 'pasta-1', name: 'Espaguetis con vongole', category: 'Пасты', price: '1500', weight: '320 г', description: 'Паста со свежими моллюсками в легком соусе с чесноком и белым вином', ingredients: ['Спагетти', 'Моллюски', 'Чеснок', 'Белое вино', 'Петрушка'] },
    { id: 'pasta-2', name: 'Fettuccine Alfredo', category: 'Пасты', price: '1100', weight: '350 г', description: 'Паста феттучини в сливочном соусе с пармезаном', ingredients: ['Феттучини', 'Сливочный соус', 'Пармезан', 'Масло'] },
    { id: 'pasta-3', name: 'Penne all\'arrabbiata', category: 'Пасты', price: '950', weight: '300 г', description: 'Острая паста пенне с томатным соусом и перцем чили', ingredients: ['Пенне', 'Томатный соус', 'Чеснок', 'Перец чили', 'Петрушка'] },
    { id: 'pasta-4', name: 'Lasagne al forno', category: 'Пасты', price: '1600', weight: '400 г', description: 'Классическая лазанья с мясным соусом, бешамель и сыром', ingredients: ['Листы лазаньи', 'Мясной соус', 'Бешамель', 'Моцарелла', 'Пармезан'] },
    { id: 'pasta-5', name: 'Carbonara', category: 'Пасты', price: '1300', weight: '330 г', description: 'Паста карбонара с беконом, яйцом и пармезаном', ingredients: ['Спагетти', 'Бекон', 'Яйцо', 'Пармезан', 'Черный перец'] },
    
    { id: 'hot-1', name: 'Risoto con setas', category: 'Горячие блюда', price: '1200', weight: '400 г', description: 'Кремовое рисовое блюдо с лесными грибами и пармезаном', ingredients: ['Рис арборио', 'Грибы', 'Пармезан', 'Белое вино', 'Лук'] },
    { id: 'hot-2', name: 'Osso Buco', category: 'Горячие блюда', price: '1800', weight: '450 г', description: 'Тушеная телячья голень с овощами и белым вином', ingredients: ['Телячья голень', 'Морковь', 'Сельдерей', 'Лук', 'Белое вино'] },
    { id: 'hot-3', name: 'Saltimbocca alla Romana', category: 'Горячие блюда', price: '1500', weight: '300 г', description: 'Телятина с прошутто и шалфеем', ingredients: ['Телятина', 'Прошутто', 'Шалфей', 'Белое вино', 'Масло'] },
    { id: 'hot-4', name: 'Pollo alla Parmigiana', category: 'Горячие блюда', price: '1100', weight: '350 г', description: 'Куриная грудка в панировке с томатным соусом и моцареллой', ingredients: ['Куриная грудка', 'Панировка', 'Томатный соус', 'Моцарелла', 'Пармезан'] },
    
    { id: 'drink-1', name: 'Espresso', category: 'Напитки', price: '200', weight: '30 мл', description: 'Классический итальянский эспрессо' },
    { id: 'drink-2', name: 'Cappuccino', category: 'Напитки', price: '350', weight: '200 мл', description: 'Эспрессо с молочной пеной' },
    { id: 'drink-3', name: 'Latte', category: 'Напитки', price: '380', weight: '250 мл', description: 'Эспрессо с молоком' },
    { id: 'drink-4', name: 'Fresh orange juice', category: 'Напитки', price: '450', weight: '250 мл', description: 'Свежевыжатый апельсиновый сок' },
    { id: 'drink-5', name: 'Limonata', category: 'Напитки', price: '400', weight: '300 мл', description: 'Освежающий лимонад' },
    { id: 'drink-6', name: 'Байкал', category: 'Напитки', price: '250', weight: '500 мл', description: 'Негазированная вода' },
    
    { id: 'alcohol-1', name: 'Chianti Classico', category: 'Алкоголь', price: '3500', weight: '750 мл', description: 'Красное вино из Тосканы' },
    { id: 'alcohol-2', name: 'Prosecco', category: 'Алкоголь', price: '2800', weight: '750 мл', description: 'Игристое белое вино' },
    { id: 'alcohol-3', name: 'Negroni', category: 'Алкоголь', price: '600', weight: '100 мл', description: 'Классический коктейль' },
    { id: 'alcohol-4', name: 'Aperol Spritz', category: 'Алкоголь', price: '550', weight: '200 мл', description: 'Освежающий коктейль' },
    { id: 'alcohol-5', name: 'Limoncello', category: 'Алкоголь', price: '400', weight: '50 мл', description: 'Итальянский лимонный ликер' },
    
    { id: 'dessert-1', name: 'Waffle belgi con gelato', category: 'Десерты', price: '800', weight: '250 г', description: 'Бельгийские вафли с мороженым' },
    { id: 'dessert-2', name: 'Tiramisù', category: 'Десерты', price: '900', weight: '200 г', description: 'Классический итальянский десерт' },
    { id: 'dessert-3', name: 'Cheesecake', category: 'Десерты', price: '850', weight: '220 г', description: 'Нежный чизкейк' },
    { id: 'dessert-4', name: 'Panna Cotta', category: 'Десерты', price: '750', weight: '180 г', description: 'Нежный десерт с ванилью' },
    { id: 'dessert-5', name: 'Gelato', category: 'Десерты', price: '450', weight: '150 г', description: 'Итальянское мороженое' },
  ]
}

export const getMenuItemsByCategory = (category: string): MenuItem[] => {
  return getAllMenuItems().filter(item => item.category === category)
}

export const getCategories = (): string[] => {
  const categories = new Set(getAllMenuItems().map(item => item.category))
  return Array.from(categories)
}

