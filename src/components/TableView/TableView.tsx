import { TABLES } from '../../data/tablesData'
import './TableView.css'

interface Guest {
  seatNumber: number
  name: string
  phone: string
}

interface TableViewProps {
  tableId: number
  seats: number
  guests: Guest[]
  onGuestClick: (seatNumber: number) => void
}

const TableView: React.FC<TableViewProps> = ({
  tableId,
  seats,
  guests,
  onGuestClick,
}) => {
  const table = TABLES.find(t => t.id === tableId)
  const tableShape = table?.shape || 'circle'
  
  const getPlatePosition = (seatNumber: number, totalSeats: number, shape: 'circle' | 'rect') => {
    const centerX = 218.5 // Центр стола по X
    const centerY = 226.5 // Центр стола по Y (верхняя тарелка)
    const bottomCenterY = 795.5
    
    if (shape === 'rect') {
      const width = 111
      const height = 111
      const padding = 40
      
      const perimeter = 2 * (width + height)
      const seatSpacing = perimeter / totalSeats
      let currentDistance = 0
      
      for (let i = 0; i < seatNumber; i++) {
        currentDistance += seatSpacing
      }
      
      if (currentDistance < width) {
        return { x: centerX - width/2 + currentDistance, y: centerY - height/2 - padding }
      } else if (currentDistance < width + height) {
        return { x: centerX + width/2 + padding, y: centerY - height/2 + (currentDistance - width) }
      } else if (currentDistance < 2 * width + height) {
        return { x: centerX + width/2 - (currentDistance - width - height), y: centerY + height/2 + padding }
      } else {
        return { x: centerX - width/2 - padding, y: centerY + height/2 - (currentDistance - 2 * width - height) }
      }
    } else {
      const angle = ((seatNumber - 1) * 360) / totalSeats - 90
      const radius = 120
      
      if (totalSeats === 2) {
        if (seatNumber === 1) {
          return { x: centerX, y: centerY - radius }
        } else {
          return { x: centerX, y: bottomCenterY + radius }
        }
      }
      
      const rad = (angle * Math.PI) / 180
      const x = centerX + radius * Math.cos(rad)
      const y = centerY + radius * Math.sin(rad)
      
      return { x, y }
    }
  }

  const getGuest = (seatNumber: number): Guest | undefined => {
    return guests.find(g => g.seatNumber === seatNumber)
  }

  const renderTable = () => {
    if (tableShape === 'rect') {
      const width = 111
      const height = 111
      const centerX = 218.5
      const centerY = 226.5
      
      return (
        <rect
          x={centerX - width/2}
          y={centerY - height/2}
          width={width}
          height={height}
          rx="55.5"
          fill="#A9824E"
          stroke="#FFFFFF"
          strokeWidth="3"
          className="table-view__table-shape"
        />
      )
    } else {
      const centerX = 218.5
      const centerY = 226.5
      const radius = 46.5
      
      return (
        <circle
          cx={centerX}
          cy={centerY}
          r={radius}
          fill="#A9824E"
          stroke="#FFFFFF"
          strokeWidth="3"
          className="table-view__table-shape"
        />
      )
    }
  }

  return (
    <div className="table-view">
      <div className="table-view__container">
        <div className="table-view__svg-wrapper">
          <svg
            viewBox="0 0 437 1016"
            className="table-view__svg"
            preserveAspectRatio="xMidYMid meet"
          >
            {/* Фон */}
            <rect y="153" width="437" height="710" rx="10" fill="#BBBBBB"/>
            
            {/* Стол */}
            {renderTable()}
            
            {/* Подпись с количеством мест */}
            <text
              x="218.5"
              y={tableShape === 'rect' ? "226.5" : "226.5"}
              textAnchor="middle"
              dominantBaseline="middle"
              fill="#FFFFFF"
              fontSize="18"
              fontWeight="700"
              className="table-view__seats-label"
            >
              {seats} мест
            </text>
            
            {/* Интерактивные тарелки (стулья) */}
            {Array.from({ length: seats }, (_, i) => {
              const seatNumber = i + 1
              const guest = getGuest(seatNumber)
              const position = getPlatePosition(seatNumber, seats, tableShape)
              const hasGuest = !!guest

              return (
                <g key={seatNumber}>
                  <circle
                    cx={position.x}
                    cy={position.y}
                    r="25"
                    fill={hasGuest ? '#51cf66' : '#D9D9D9'}
                    fillOpacity={hasGuest ? 0.9 : 0.7}
                    stroke={hasGuest ? '#FFFFFF' : 'rgba(0, 0, 0, 0.3)'}
                    strokeWidth={hasGuest ? 3 : 2}
                    className="table-view__plate"
                    style={{
                      cursor: 'pointer',
                      transition: 'none',
                    }}
                    onClick={() => onGuestClick(seatNumber)}
                  />
                  {hasGuest && (
                    <text
                      x={position.x}
                      y={position.y + 4}
                      textAnchor="middle"
                      dominantBaseline="middle"
                      fill="#FFFFFF"
                      fontSize="10"
                      pointerEvents="none"
                      className="table-view__plate-name"
                    >
                      {guest.name}
                    </text>
                  )}
                </g>
              )
            })}
          </svg>
        </div>
        
        <div className="table-view__info">
          <h3 className="table-view__title">Стол №{tableId}</h3>
          <p className="table-view__seats">Мест: {seats}</p>
          <p className="table-view__guests-count">
            Заполнено: {guests.length} / {seats}
          </p>
        </div>
      </div>
    </div>
  )
}

export default TableView
