export interface Table {
  id: number
  x: number // Позиция X в процентах от ширины контейнера
  y: number // Позиция Y в процентах от высоты контейнера
  seats: number
  shape: 'circle' | 'rect'
  width?: number // Ширина для прямоугольных столов (в процентах)
  height?: number
}

export const TABLES: Table[] = [
  { id: 1, x: 7.5, y: 23, seats: 6, shape: 'circle' },
  { id: 2, x: 9.7, y: 27, seats: 6, shape: 'circle' },
  { id: 3, x: 11.3, y: 32.5, seats: 3, shape: 'circle' },
  { id: 4, x: 12.1, y: 38.5, seats: 4, shape: 'circle' },
  { id: 5, x: 12.1, y: 44.5, seats: 2, shape: 'circle' },
  { id: 6, x: 11.3, y: 50.5, seats: 2, shape: 'circle' },
  { id: 7, x: 9.7, y: 56, seats: 2, shape: 'circle' },
  { id: 8, x: 7.5, y: 60.5, seats: 2, shape: 'circle' },
  
  { id: 9, x: 25.4, y: 23, seats: 1, shape: 'circle' },
  { id: 10, x: 25.4, y: 88, seats: 4, shape: 'circle' },
  { id: 11, x: 25.4, y: 8.5, seats: 4, shape: 'circle' },
  { id: 12, x: 25.4, y: 73.5, seats: 4, shape: 'circle' },
  { id: 13, x: 29.9, y: 3.5, seats: 1, shape: 'circle' }, // Бар
  { id: 14, x: 29.9, y: 69, seats: 1, shape: 'circle' }, // Бар
  { id: 15, x: 29.9, y: 27.5, seats: 1, shape: 'circle' }, // Бар
  { id: 16, x: 34.4, y: 8.5, seats: 1, shape: 'circle' }, // Бар
  { id: 17, x: 34.4, y: 73.5, seats: 1, shape: 'circle' }, // Бар
  { id: 18, x: 34.4, y: 23, seats: 1, shape: 'circle' }, // Бар
  { id: 19, x: 34.4, y: 88, seats: 1, shape: 'circle' },
  
  { id: 20, x: 40.6, y: 27.5, seats: 2, shape: 'circle' },
  { id: 21, x: 40.6, y: 53.5, seats: 2, shape: 'circle' },
  { id: 22, x: 40.6, y: 43, seats: 2, shape: 'circle' },
  { id: 23, x: 40.6, y: 69, seats: 2, shape: 'circle' },
  { id: 24, x: 47.6, y: 27.5, seats: 2, shape: 'circle' },
  { id: 25, x: 47.6, y: 53.5, seats: 2, shape: 'circle' },
  { id: 26, x: 47.6, y: 43, seats: 2, shape: 'circle' },
  { id: 27, x: 47.6, y: 69, seats: 2, shape: 'circle' },
  
  { id: 28, x: 55.3, y: 26.5, seats: 1, shape: 'circle' },
  { id: 29, x: 55.3, y: 93, seats: 1, shape: 'circle' }, // Бар
  { id: 30, x: 55.3, y: 3.5, seats: 1, shape: 'circle' }, // Бар
  { id: 31, x: 55.3, y: 70, seats: 1, shape: 'circle' }, // Бар
  { id: 32, x: 66.7, y: 26.5, seats: 1, shape: 'circle' }, // Бар
  { id: 33, x: 66.7, y: 93, seats: 1, shape: 'circle' }, // Бар
  { id: 34, x: 66.7, y: 3.5, seats: 1, shape: 'circle' }, // Бар
  { id: 35, x: 66.7, y: 70, seats: 1, shape: 'circle' }, // Бар
  { id: 36, x: 72.5, y: 20, seats: 1, shape: 'circle' }, // Бар
  { id: 37, x: 72.5, y: 62.5, seats: 1, shape: 'circle' }, // Бар
  { id: 38, x: 72.5, y: 35, seats: 1, shape: 'circle' }, // Бар
  { id: 39, x: 72.5, y: 77.5, seats: 1, shape: 'circle' }, // Бар
  { id: 40, x: 76.8, y: 41.5, seats: 1, shape: 'circle' }, // Бар
  { id: 41, x: 76.8, y: 57, seats: 1, shape: 'circle' }, // Бар
  { id: 42, x: 79.6, y: 20, seats: 1, shape: 'circle' }, // Бар
  { id: 43, x: 79.6, y: 62.5, seats: 1, shape: 'circle' }, // Бар
  { id: 44, x: 79.6, y: 35, seats: 1, shape: 'circle' }, // Бар
  { id: 45, x: 79.6, y: 77.5, seats: 1, shape: 'circle' }, // Бар
  { id: 46, x: 83.8, y: 41.5, seats: 1, shape: 'circle' }, // Бар
  { id: 47, x: 83.8, y: 57, seats: 1, shape: 'circle' }, // Бар
  { id: 48, x: 29.9, y: 93, seats: 1, shape: 'circle' }, // Бар
]

