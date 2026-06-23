import React from "react";

const EmptyState = ({ title = "No items found", description = "Try adjusting your filters or add new data.", action }) => {
  return (
    <div className="empty-state">
      <h2>{title}</h2>
      <p>{description}</p>
      {action && <div className="empty-state__action">{action}</div>}
    </div>
  );
};

export default EmptyState;
