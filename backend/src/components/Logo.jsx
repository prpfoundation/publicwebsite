import React from 'react';
import logoSrc from '../../public/PRPLogo.svg'; // Adjust path as needed

const Logo = ({ className = '' }) => {
  return <img src={logoSrc} alt="PRP Logo" className={className} />;
};

export default Logo;
