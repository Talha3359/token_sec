'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { FiMenu, FiX, FiChevronDown } from 'react-icons/fi';
import LanguageSelector from './LanguageSelector';

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [openDropdown, setOpenDropdown] = useState<string | null>(null);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navigation = {
        products: [
            { name: 'T-REX Platform', href: '/t-rex-platform' },
            { name: 'T-REX Engine', href: '/t-rex-engine' },
        ],
        solutions: [
            { name: 'Tokenized Real Estate', href: '/tokenized-real-estate' },
            { name: 'Tokenized Private Equity', href: '/tokenized-equity' },
            { name: 'Tokenized Funds', href: '/tokenized-funds' },
            { name: 'Tokenized Debt', href: '/tokenized-debt' },
        ],
        resources: {
            erc3643: [
                { name: 'ERC-3643 Overview', href: '/erc3643' },
                { name: 'ERC3643 Association', href: 'https://www.erc3643.org/', external: true },
                { name: 'DINO Distribution Network', href: '/dino' },
            ],
            industry: [
                { name: 'Resource Centre', href: '/resource-center' },
                { name: 'Real World Asset (RWA) Tokenization Ecosystem Map', href: '/real-world-asset-rwa-tokenization-ecosystem-map' },
                { name: 'The DeFi Ecosystem', href: '/defi-ecosystem' },
                { name: 'The Security Token Ecosystem', href: '/the-security-token-ecosystem' },
            ],
        },
        company: {
            aboutUs: [
                { name: 'Press Releases', href: '/news' },
                { name: 'Vision', href: '/about-us' },
                { name: 'Team', href: '/team' },
                { name: 'Partners', href: '/partners' },
            ],
            careers: [
                { name: 'Why Join Us', href: '/why-join-us' },
                { name: 'Open Positions', href: '/jobs' },
            ],
            other: [
                { name: 'Events', href: '/events' },
                { name: 'Press & Media Kit', href: '/press' },
            ],
        },
    };

    return (
        <header
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md' : 'bg-white/95 backdrop-blur-sm'
                }`}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-20">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <img
                            src="/tokensec-logo.jpg"
                            alt="TokenSec Logo"
                            className="h-12 w-auto"
                        />
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden lg:flex items-center space-x-4 xl:space-x-6 flex-nowrap">
                        {/* Products Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors">
                                <span>Products</span>
                                <FiChevronDown className="w-4 h-4" />
                            </button>
                            <div className="absolute top-full left-0 mt-2 w-56 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                <div className="py-2">
                                    {navigation.products.map((item) => (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors"
                                        >
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Solutions Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors">
                                <span>Solutions</span>
                                <FiChevronDown className="w-4 h-4" />
                            </button>
                            <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                <div className="py-2">
                                    {navigation.solutions.map((item) => (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 hover:text-primary-600 transition-colors"
                                        >
                                            {item.name}
                                        </Link>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Pricing Link */}
                        <Link
                            href="/pricing"
                            className="text-gray-700 hover:text-primary-600 transition-colors"
                        >
                            Pricing
                        </Link>

                        {/* How It Works */}
                        <Link
                            href="/how-it-works"
                            className="text-gray-700 hover:text-primary-600 transition-colors"
                        >
                            How It Works
                        </Link>

                        {/* Resources Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors">
                                <span>Resources</span>
                                <FiChevronDown className="w-4 h-4" />
                            </button>
                            <div className="absolute top-full left-0 mt-2 w-80 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                <div className="py-2">
                                    <div className="px-4 py-2">
                                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">ERC-3643</h3>
                                        {navigation.resources.erc3643.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                target={item.external ? '_blank' : undefined}
                                                className="block px-2 py-2 text-sm text-gray-700 hover:text-primary-600 transition-colors"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                    <div className="border-t border-gray-100 my-2"></div>
                                    <div className="px-4 py-2">
                                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Industry</h3>
                                        {navigation.resources.industry.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                className="block px-2 py-2 text-sm text-gray-700 hover:text-primary-600 transition-colors"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Company Dropdown */}
                        <div className="relative group">
                            <button className="flex items-center space-x-1 text-gray-700 hover:text-primary-600 transition-colors">
                                <span>Company</span>
                                <FiChevronDown className="w-4 h-4" />
                            </button>
                            <div className="absolute top-full left-0 mt-2 w-64 bg-white rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                <div className="py-2">
                                    <div className="px-4 py-2">
                                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">About Us</h3>
                                        {navigation.company.aboutUs.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                className="block px-2 py-2 text-sm text-gray-700 hover:text-primary-600 transition-colors"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                    <div className="border-t border-gray-100 my-2"></div>
                                    <div className="px-4 py-2">
                                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Careers</h3>
                                        {navigation.company.careers.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                className="block px-2 py-2 text-sm text-gray-700 hover:text-primary-600 transition-colors"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                    <div className="border-t border-gray-100 my-2"></div>
                                    <div className="px-4 py-2">
                                        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wider">Other</h3>
                                        {navigation.company.other.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                className="block px-2 py-2 text-sm text-gray-700 hover:text-primary-600 transition-colors"
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Admin Panel Button */}
                        <Link
                            href="/admin/login"
                            className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 font-medium transition-colors"
                        >
                            <img
                                src="/admin-logo.png"
                                alt="Admin"
                                className="h-5 w-5"
                            />
                            <span>Admin Panel</span>
                        </Link>

                        {/* Language Selector */}
                        <LanguageSelector />

                        {/* Contact Button */}
                        <Link
                            href="/contact"
                            className="px-6 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium"
                        >
                            Contact
                        </Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <button
                        className="lg:hidden text-gray-700"
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                    >
                        {isMobileMenuOpen ? <FiX className="w-6 h-6" /> : <FiMenu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="lg:hidden py-4 border-t border-gray-200">
                        <div className="space-y-4">
                            {/* Mobile Products */}
                            <div>
                                <button
                                    onClick={() => setOpenDropdown(openDropdown === 'products' ? null : 'products')}
                                    className="flex items-center justify-between w-full text-gray-700 font-medium"
                                >
                                    <span>Products</span>
                                    <FiChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'products' ? 'rotate-180' : ''}`} />
                                </button>
                                {openDropdown === 'products' && (
                                    <div className="mt-2 ml-4 space-y-2">
                                        {navigation.products.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                className="block text-sm text-gray-600 hover:text-primary-600"
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Mobile Solutions */}
                            <div>
                                <button
                                    onClick={() => setOpenDropdown(openDropdown === 'solutions' ? null : 'solutions')}
                                    className="flex items-center justify-between w-full text-gray-700 font-medium"
                                >
                                    <span>Solutions</span>
                                    <FiChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'solutions' ? 'rotate-180' : ''}`} />
                                </button>
                                {openDropdown === 'solutions' && (
                                    <div className="mt-2 ml-4 space-y-2">
                                        {navigation.solutions.map((item) => (
                                            <Link
                                                key={item.name}
                                                href={item.href}
                                                className="block text-sm text-gray-600 hover:text-primary-600"
                                                onClick={() => setIsMobileMenuOpen(false)}
                                            >
                                                {item.name}
                                            </Link>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <Link
                                href="/pricing"
                                className="block text-gray-700 font-medium"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Pricing
                            </Link>

                            <Link
                                href="/how-it-works"
                                className="block text-gray-700 font-medium"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                How It Works
                            </Link>

                            {/* Mobile Resources */}
                            <div>
                                <button
                                    onClick={() => setOpenDropdown(openDropdown === 'resources' ? null : 'resources')}
                                    className="flex items-center justify-between w-full text-gray-700 font-medium"
                                >
                                    <span>Resources</span>
                                    <FiChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'resources' ? 'rotate-180' : ''}`} />
                                </button>
                                {openDropdown === 'resources' && (
                                    <div className="mt-2 ml-4 space-y-3">
                                        <div>
                                            <h4 className="text-xs font-semibold text-gray-400 uppercase mb-2">ERC-3643</h4>
                                            {navigation.resources.erc3643.map((item) => (
                                                <Link
                                                    key={item.name}
                                                    href={item.href}
                                                    target={item.external ? '_blank' : undefined}
                                                    className="block text-sm text-gray-600 hover:text-primary-600 mb-1"
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                >
                                                    {item.name}
                                                </Link>
                                            ))}
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-semibold text-gray-400 uppercase mb-2">Industry</h4>
                                            {navigation.resources.industry.map((item) => (
                                                <Link
                                                    key={item.name}
                                                    href={item.href}
                                                    className="block text-sm text-gray-600 hover:text-primary-600 mb-1"
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                >
                                                    {item.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Mobile Company */}
                            <div>
                                <button
                                    onClick={() => setOpenDropdown(openDropdown === 'company' ? null : 'company')}
                                    className="flex items-center justify-between w-full text-gray-700 font-medium"
                                >
                                    <span>Company</span>
                                    <FiChevronDown className={`w-4 h-4 transition-transform ${openDropdown === 'company' ? 'rotate-180' : ''}`} />
                                </button>
                                {openDropdown === 'company' && (
                                    <div className="mt-2 ml-4 space-y-3">
                                        <div>
                                            <h4 className="text-xs font-semibold text-gray-400 uppercase mb-2">About Us</h4>
                                            {navigation.company.aboutUs.map((item) => (
                                                <Link
                                                    key={item.name}
                                                    href={item.href}
                                                    className="block text-sm text-gray-600 hover:text-primary-600 mb-1"
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                >
                                                    {item.name}
                                                </Link>
                                            ))}
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-semibold text-gray-400 uppercase mb-2">Careers</h4>
                                            {navigation.company.careers.map((item) => (
                                                <Link
                                                    key={item.name}
                                                    href={item.href}
                                                    className="block text-sm text-gray-600 hover:text-primary-600 mb-1"
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                >
                                                    {item.name}
                                                </Link>
                                            ))}
                                        </div>
                                        <div>
                                            <h4 className="text-xs font-semibold text-gray-400 uppercase mb-2">Other</h4>
                                            {navigation.company.other.map((item) => (
                                                <Link
                                                    key={item.name}
                                                    href={item.href}
                                                    className="block text-sm text-gray-600 hover:text-primary-600 mb-1"
                                                    onClick={() => setIsMobileMenuOpen(false)}
                                                >
                                                    {item.name}
                                                </Link>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <Link
                                href="/admin/login"
                                className="flex items-center justify-center space-x-2 w-full px-5 py-3 text-gray-600 font-semibold hover:bg-gray-50 rounded-lg transition-colors"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                <img
                                    src="/admin-logo.png"
                                    alt="Admin"
                                    className="h-5 w-5"
                                />
                                <span>Admin Panel</span>
                            </Link>

                            <Link
                                href="/contact"
                                className="block w-full px-6 py-2.5 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors font-medium text-center"
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                Contact
                            </Link>
                        </div>
                    </div>
                )}
            </nav>
        </header>
    );
}
