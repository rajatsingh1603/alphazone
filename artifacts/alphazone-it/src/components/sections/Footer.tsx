import { Link } from "wouter";
import { Twitter, Linkedin, Youtube, Github } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#05111d] pt-20 pb-10 px-6 border-t border-border">
      <div className="max-w-[1400px] mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-20">
        
        {/* Brand Column */}
        <div className="col-span-2 lg:col-span-1">
          <Link href="/" className="text-2xl font-black tracking-tight text-white flex items-center gap-1.5 mb-6">
            AlphaZone<span className="text-primary text-3xl leading-none">.</span>
          </Link>
          <p className="text-gray-400 text-sm mb-8 leading-relaxed max-w-xs">
            The unified IT operations platform built for the modern enterprise. Secure, scale, and simplify your IT infrastructure.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-gray-500 hover:text-primary transition-colors"><Twitter className="w-5 h-5" /></a>
            <a href="#" className="text-gray-500 hover:text-primary transition-colors"><Linkedin className="w-5 h-5" /></a>
            <a href="#" className="text-gray-500 hover:text-primary transition-colors"><Youtube className="w-5 h-5" /></a>
            <a href="#" className="text-gray-500 hover:text-primary transition-colors"><Github className="w-5 h-5" /></a>
          </div>
        </div>

        {/* Links Columns */}
        <div>
          <h4 className="text-white font-bold mb-6">Products</h4>
          <ul className="space-y-4 text-sm font-medium text-gray-400">
            <li><Link href="/" className="hover:text-primary transition-colors">Endpoint Management</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Patch Management</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Backup & Disaster Recovery</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Ticketing & Service Desk</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Remote Access</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Software Deployment</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Solutions</h4>
          <ul className="space-y-4 text-sm font-medium text-gray-400">
            <li><Link href="/" className="hover:text-primary transition-colors">For IT Departments</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">For MSPs</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Healthcare IT</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Financial Services</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Education</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Government</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-sm font-medium text-gray-400">
            <li><Link href="/" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Leadership</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Careers</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Newsroom</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Contact</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Trust Center</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Resources</h4>
          <ul className="space-y-4 text-sm font-medium text-gray-400">
            <li><Link href="/" className="hover:text-primary transition-colors">Blog</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Case Studies</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Webinars</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Documentation</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">API Reference</Link></li>
            <li><Link href="/" className="hover:text-primary transition-colors">Community Forum</Link></li>
          </ul>
        </div>

      </div>

      <div className="max-w-[1400px] mx-auto pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500 font-medium">
        <p>© {new Date().getFullYear()} Alpha Zone Information Technology. All rights reserved.</p>
        <div className="flex gap-6">
          <Link href="/" className="hover:text-white transition-colors">Privacy Policy</Link>
          <Link href="/" className="hover:text-white transition-colors">Terms of Service</Link>
          <Link href="/" className="hover:text-white transition-colors">Cookie Policy</Link>
          <Link href="/" className="hover:text-white transition-colors">Security</Link>
        </div>
      </div>
    </footer>
  );
}
