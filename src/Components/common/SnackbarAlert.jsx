import React from "react";

const SnackbarAlert = ({ message, severity = "info", onClose }) => {
  if (!message) return null;

  return (
    <div className={`snackbar snackbar--${severity}`}>
      <span>{message}</span>
      {onClose && (
        <button type="button" onClick={onClose} aria-label="Close alert">
          ×
        </button>
      )}
    </div>
  );
};

export default SnackbarAlert;
