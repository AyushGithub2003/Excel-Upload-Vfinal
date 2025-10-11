import React from 'react';
import { ActionIcon, useMantineColorScheme, useComputedColorScheme } from '@mantine/core';
import { FaSun, FaMoon } from 'react-icons/fa';
import './Header.css';
import logo from '../assets/image.png';

const Header: React.FC = () => {
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light');
  return (
    <header className="header-bar">
      <img src={logo} alt="Logo" className="wissen-logo" />
      <div className="header-title-block">
        <div className="header-title-main">Professional Excel Upload Solution</div>
        <div className="header-title-sub">Upload, validate, and process your Excel files with advanced column mapping and data preview capabilities.</div>
      </div>
      <ActionIcon
        onClick={() => setColorScheme(computedColorScheme === 'light' ? 'dark' : 'light')}
        variant="default"
        size="lg"
        aria-label="Toggle color scheme"
        className="header-theme-btn"
      >
        {computedColorScheme === 'light' ? <FaMoon size="1.2rem" /> : <FaSun size="1.2rem" />}
      </ActionIcon>
    </header>
  );
};

export default Header; 