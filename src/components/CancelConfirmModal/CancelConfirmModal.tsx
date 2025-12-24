import React from 'react'
import './CancelConfirmModal.css'

interface CancelConfirmModalProps {
  isCancelling: boolean
  onConfirm: () => void
  onCancel: () => void
}

const CancelConfirmModal: React.FC<CancelConfirmModalProps> = ({
  isCancelling,
  onConfirm,
  onCancel
}) => {
  const getCancelButtonText = (isCancelling: boolean) => {
    return isCancelling ? "Отмена..." : "Да, отменить"
  }

  return (
    <div
      className="profile-page__cancel-modal-overlay"
      onClick={onCancel}
    >
      <div
        className="profile-page__cancel-modal"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="profile-page__cancel-modal-icon">⚠️</div>
        <h3 className="profile-page__cancel-modal-title">
          Отменить бронирование?
        </h3>
        <p className="profile-page__cancel-modal-text">
          Вы точно хотите отменить эту бронь? Это действие нельзя отменить.
        </p>
        <div className="profile-page__cancel-modal-actions">
          <button
            onClick={onCancel}
            disabled={isCancelling}
            className="profile-page__button profile-page__button--secondary profile-page__button--flex"
          >
            Нет, оставить
          </button>
          <button
            onClick={onConfirm}
            disabled={isCancelling}
            className="profile-page__button profile-page__button--danger profile-page__button--flex"
          >
            {getCancelButtonText(isCancelling)}
          </button>
        </div>
      </div>
    </div>
  )
}

export default CancelConfirmModal


