
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-white dark:bg-background-dark pt-20 pb-10 border-t border-gray-100 dark:border-white/5">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          <div className="col-span-1">
            <div className="flex items-center gap-2 mb-8">
              <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
                <span className="material-symbols-outlined text-white">restaurant</span>
              </div>
              <span className="text-2xl font-extrabold tracking-tight">FOODIE DASH</span>
            </div>
            <p className="text-gray-500 dark:text-gray-400 leading-relaxed mb-6">
              Freshly prepared Asian and fast food delivered right to your door. Experience the taste of excellence.
            </p>
            <div className="flex gap-4">
              <a className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all" href="#">
                <span className="material-symbols-outlined text-sm">facebook</span>
              </a>
              <a className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all" href="#">
                <span className="material-symbols-outlined text-sm">alternate_email</span>
              </a>
              <a className="w-10 h-10 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all" href="#">
                <span className="material-symbols-outlined text-sm">share</span>
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-primary">Support</h4>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400">
              <li><a className="hover:text-primary transition-colors" href="#">About Us</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Privacy Policy</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Terms & Condition</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-primary">Company</h4>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400">
              <li><a className="hover:text-primary transition-colors" href="#">My Account</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Order Tracking</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Wholesale</a></li>
              <li><a className="hover:text-primary transition-colors" href="#">Affiliate Program</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-8 uppercase tracking-widest text-primary">Contact Info</h4>
            <ul className="space-y-4 text-gray-500 dark:text-gray-400">
              <li className="flex items-start gap-4">
                <span className="material-symbols-outlined text-primary">location_on</span>
                <span>123 Food Street, Delicious City, FD 12345</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="material-symbols-outlined text-primary">phone</span>
                <span>+1 (234) 567 890</span>
              </li>
              <li className="flex items-center gap-4">
                <span className="material-symbols-outlined text-primary">email</span>
                <span>contact@odorfood.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="pt-8 border-t border-gray-100 dark:border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 dark:text-gray-400 text-sm">© 2024 Foodie Dash Delivery. All rights reserved.</p>
          <div className="flex gap-4">
             <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" className="h-4 grayscale opacity-50" alt="visa" />
             <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" className="h-6 grayscale opacity-50" alt="mastercard" />
          </div>
        </div>
      </div>
    </footer>
  );
};
