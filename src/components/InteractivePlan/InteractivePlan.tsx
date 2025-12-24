import React from 'react'
import planImage from '../../assets/images/Group 2.png'
import './InteractivePlan.css'

interface InteractivePlanProps {
  selectedTable: number | null
  onTableSelect: (tableId: number) => void
  bookedTables: number[]
}

const InteractivePlan: React.FC<InteractivePlanProps> = ({
  selectedTable,
  onTableSelect,
  bookedTables,
}) => {
  return (
    <div className="interactive-plan">
      <div className="interactive-plan__container">
        <img 
          src={planImage} 
          alt="План ресторана" 
          className="interactive-plan__image"
        />
      </div>
      <div className="interactive-plan__legend">
        <div className="interactive-plan__legend-item">
          <div className="interactive-plan__legend-color interactive-plan__legend-color--free"></div>
          <span>Свободные столы</span>
        </div>
        <div className="interactive-plan__legend-item">
          <div className="interactive-plan__legend-color interactive-plan__legend-color--selected"></div>
          <span>Выбранный стол</span>
        </div>
        <div className="interactive-plan__legend-item">
          <div className="interactive-plan__legend-color interactive-plan__legend-color--booked"></div>
          <span>Занятые столы</span>
        </div>
      </div>
    </div>
  )
}

export default InteractivePlan

