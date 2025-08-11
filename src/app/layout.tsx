import React from 'react';

const Layout: React.FC = ({ children }) => {
  return (
    <div>
      <header>
        <h1>Enterprise Application</h1>
      </header>
      <main>{children}</main>
      <footer>
        <p>© 2025 Enterprise Application. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;