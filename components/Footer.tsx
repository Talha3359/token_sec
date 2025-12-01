import Link from 'next/link';
import { FaLinkedin, FaTwitter, FaGithub, FaYoutube } from 'react-icons/fa';

export default function Footer() {
    return (
        <footer className="bg-dark-900 text-gray-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                    {/* Company Info */}
                    <div className="lg:col-span-2">
                        <div className="text-2xl font-bold text-white mb-4">
                            TokenSec
                        </div>
                        <p className="text-gray-400 mb-6 max-w-md">
                            The institutional onchain operating system for financial institutions to compliantly issue, manage, and distribute blockchain-based assets.
                        </p>
                        <div className="flex space-x-4">
                            <a
                                href="https://linkedin.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-primary-400 transition-colors"
                            >
                                <FaLinkedin className="w-6 h-6" />
                            </a>
                            <a
                                href="https://twitter.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-primary-400 transition-colors"
                            >
                                <FaTwitter className="w-6 h-6" />
                            </a>
                            <a
                                href="https://github.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-primary-400 transition-colors"
                            >
                                <FaGithub className="w-6 h-6" />
                            </a>
                            <a
                                href="https://youtube.com"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-gray-400 hover:text-primary-400 transition-colors"
                            >
                                <FaYoutube className="w-6 h-6" />
                            </a>
                        </div>
                    </div>

                    {/* Products */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Products</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/t-rex-platform" className="hover:text-primary-400 transition-colors">
                                    T-REX Platform
                                </Link>
                            </li>
                            <li>
                                <Link href="/t-rex-engine" className="hover:text-primary-400 transition-colors">
                                    T-REX Engine
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Solutions */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Solutions</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/tokenized-real-estate" className="hover:text-primary-400 transition-colors">
                                    Real Estate
                                </Link>
                            </li>
                            <li>
                                <Link href="/tokenized-equity" className="hover:text-primary-400 transition-colors">
                                    Private Equity
                                </Link>
                            </li>
                            <li>
                                <Link href="/tokenized-funds" className="hover:text-primary-400 transition-colors">
                                    Funds
                                </Link>
                            </li>
                            <li>
                                <Link href="/tokenized-debt" className="hover:text-primary-400 transition-colors">
                                    Debt
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-white font-semibold mb-4">Company</h3>
                        <ul className="space-y-2">
                            <li>
                                <Link href="/about-us" className="hover:text-primary-400 transition-colors">
                                    About Us
                                </Link>
                            </li>
                            <li>
                                <Link href="/team" className="hover:text-primary-400 transition-colors">
                                    Team
                                </Link>
                            </li>
                            <li>
                                <Link href="/partners" className="hover:text-primary-400 transition-colors">
                                    Partners
                                </Link>
                            </li>
                            <li>
                                <Link href="/news" className="hover:text-primary-400 transition-colors">
                                    Press Releases
                                </Link>
                            </li>
                            <li>
                                <Link href="/jobs" className="hover:text-primary-400 transition-colors">
                                    Careers
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-primary-400 transition-colors">
                                    Contact
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
                    <p className="text-gray-400 text-sm">
                        © {new Date().getFullYear()} TokenSec. All rights reserved.
                    </p>
                    <div className="flex space-x-6 mt-4 md:mt-0">
                        <Link href="/privacy" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                            Privacy Policy
                        </Link>
                        <Link href="/terms" className="text-gray-400 hover:text-primary-400 text-sm transition-colors">
                            Terms of Service
                        </Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
