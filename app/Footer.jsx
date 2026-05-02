'use client';
import React from 'react';

export default function Footer({ lang, i18n }) {
    const currentYear = new Date().getFullYear();

    return (
        <footer>
            <div style={{ marginBottom: '15px', display: 'flex', justifyContent: 'center', gap: '20px', flexWrap: 'wrap' }}>
                <a href="/privacy" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '600' }}>
                    {lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
                </a>
                <a href="/terms" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '600' }}>
                    {lang === 'ar' ? 'شروط الاستخدام' : 'Terms of Use'}
                </a>
                <a href="/contact" style={{ color: 'var(--primary)', textDecoration: 'none', fontWeight: '600' }}>
                    {lang === 'ar' ? 'اتصل بنا' : 'Contact Us'}
                </a>
            </div>
            <div>
                <span>{i18n[lang].rights}</span> &copy; {currentYear} - <span>{i18n[lang].footerPortal}</span>
            </div>
        </footer>
    );
}