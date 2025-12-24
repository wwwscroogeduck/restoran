export const dishNameToId: Record<string, string> = {
  'Caprese': 'salad-1',
  'Insalata di rucola': 'salad-2',
  'Insalata mista': 'salad-3',
  'Insalata di mare': 'salad-4',
  
  'Pizza con mortadella': 'pizza-1',
  'Pizza Margherita': 'pizza-2',
  'Pizza Quattro Stagioni': 'pizza-3',
  'Pizza Prosciutto e Funghi': 'pizza-4',
  'Pizza Diavola': 'pizza-5',
  
  'Espaguetis con vongole': 'pasta-1',
  'Fettuccine Alfredo': 'pasta-2',
  'Penne all\'arrabbiata': 'pasta-3',
  'Lasagne al forno': 'pasta-4',
  'Carbonara': 'pasta-5',
  
  'Risoto con setas': 'hot-1',
  'Osso Buco': 'hot-2',
  'Saltimbocca alla Romana': 'hot-3',
  'Pollo alla Parmigiana': 'hot-4',
  
  'Espresso': 'drink-1',
  'Cappuccino': 'drink-2',
  'Latte': 'drink-3',
  'Fresh orange juice': 'drink-4',
  'Limonata': 'drink-5',
  'Байкал': 'drink-6',
  
  'Chianti Classico': 'alcohol-1',
  'Prosecco': 'alcohol-2',
  'Negroni': 'alcohol-3',
  'Aperol Spritz': 'alcohol-4',
  'Limoncello': 'alcohol-5',
  
  'Waffle belgi con gelato': 'dessert-1',
  'Tiramisù': 'dessert-2',
  'Cheesecake': 'dessert-3',
  'Panna Cotta': 'dessert-4',
  'Gelato': 'dessert-5',
};

export const getDishIdByName = (name: string): string | null => {
  return dishNameToId[name] || null;
};


