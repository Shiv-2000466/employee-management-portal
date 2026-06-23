import React from "react";

const MainLayout = ({ children }) => {
  return (
    <div className="main-layout">
      <header className="main-layout__header">
        <h1>Employee Management Portal</h1>
      </header>
      <main className="main-layout__content">{children}</main>
      <footer className="main-layout__footer">
        <p>© {new Date().getFullYear()} Company Name</p>
      </footer>
    </div>
  );
};

export default MainLayout;
