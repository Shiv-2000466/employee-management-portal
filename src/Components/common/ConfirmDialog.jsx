import React from "react";

const ConfirmDialog = ({ title, message, onConfirm, onCancel }) => {
  return (
    <div className="confirm-dialog">
      <div className="confirm-dialog__content">
        <h2>{title || "Confirm"}</h2>
        <p>{message || "Are you sure you want to continue?"}</p>
        <div className="confirm-dialog__actions">
          <button type="button" onClick={onCancel} className="button button--secondary">
            Cancel
          </button>
          <button type="button" onClick={onConfirm} className="button button--primary">
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmDialog;
