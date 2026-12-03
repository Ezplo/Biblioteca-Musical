import React, { Component } from 'react';

class Header extends Component {
  render() {
    return (
      <header className="topbar">
        <div className="topbar-brand">
          <div className="brand-icon">♫</div>
          <h1>Mi música</h1>
        </div>
        <div className="topbar-message">Tu espacio para escuchar lo que te gusta.</div>
        <div className="profile-avatar">E</div>
      </header>
    );
  }
}

export default Header;