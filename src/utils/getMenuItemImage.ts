import {
  dishEspaguetis,
  dishRisoto,
  dishCaprese,
  dishPizza,
  dishRucola,
  dishMare,
  dishMista,
  vafliImage,
  water1,
  esspreso,
  capuchino,
  latte,
  juice,
  limonad,
  tiramisuImage,
  cheesecakeImage,
  Chianti,
  Proseco,
  Negroni,
  Aperol,
  Limon,
  Margherita,
  Stagioni,
  Funghi,
  Diavola,
} from './menuImages'

const menuItemImages: Record<string, string> = {
  'salad-1': dishCaprese,
  'salad-2': dishRucola,
  'salad-3': dishMista,
  'salad-4': dishMare,
  
  'pizza-1': dishPizza,
  'pizza-2': Margherita,
  'pizza-3': Stagioni,
  'pizza-4': Funghi,
  'pizza-5': Diavola,
  
  'pasta-1': dishEspaguetis,
  'pasta-2': dishEspaguetis,
  'pasta-3': dishEspaguetis,
  'pasta-4': dishEspaguetis,
  'pasta-5': dishEspaguetis,
  
  'hot-1': dishRisoto,
  'hot-2': dishRisoto,
  'hot-3': dishRisoto,
  'hot-4': dishRisoto,
  
  'drink-1': esspreso,
  'drink-2': capuchino,
  'drink-3': latte,
  'drink-4': juice,
  'drink-5': limonad,
  'drink-6': water1,
  
  'alcohol-1': Chianti,
  'alcohol-2': Proseco,
  'alcohol-3': Negroni,
  'alcohol-4': Aperol,
  'alcohol-5': Limon,
  
  'dessert-1': vafliImage,
  'dessert-2': tiramisuImage,
  'dessert-3': cheesecakeImage,
  'dessert-4': tiramisuImage,
  'dessert-5': vafliImage,
}

export const getMenuItemImage = (itemId: string): string | null => {
  return menuItemImages[itemId] || null
}

