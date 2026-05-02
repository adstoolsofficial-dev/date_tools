'use client';
import React from 'react';

export default function Header({ lang, isDarkMode, toggleLang, toggleTheme }) {
    return (
        <div className="header">
            <div className="top-controls">
                <button onClick={toggleTheme} className="control-btn" title={lang === 'ar' ? 'تبديل المظهر' : 'Toggle Theme'}>
                    <i className={isDarkMode ? "fa-solid fa-sun" : "fa-solid fa-moon"}></i>
                </button>
                <button onClick={toggleLang} className="control-btn" title={lang === 'ar' ? 'English' : 'عربي'}>
                    {lang === 'ar' ? 'EN' : 'عربي'}
                </button>
            </div>
            <img src="logo.png" alt="Date Tool Logo" className="logo" />
        </div>
    );
}