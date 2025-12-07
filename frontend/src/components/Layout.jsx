import React from 'react';

export function Layout({ sidebar, header, main, footer }) {
  return (
    <div className="app">
      <header className="app-header">
        <h1>Retail Sales Management</h1>
        {header}
      </header>
      <div className="app-body">
        <aside className="app-sidebar">{sidebar}</aside>
        <main className="app-main">{main}</main>
      </div>
      <footer className="app-footer">{footer}</footer>
    </div>
  );
}
