import { FaFacebook, FaInstagram, FaTwitter, FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-orange-800 text-white">
      
      {/* Top Section */}
      <div className="max-w-full  px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold mb-3">Recipe Manager</h2>
          <p className="text-sm text-orange-100">
            Discover, create and manage your favorite recipes easily.
            Cook smart, eat better ❤️
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li className="hover:text-yellow-300 cursor-pointer transition">Home</li>
            <li className="hover:text-yellow-300 cursor-pointer transition">Recipes</li>
            <li className="hover:text-yellow-300 cursor-pointer transition">About Us</li>
            <li className="hover:text-yellow-300 cursor-pointer transition">Contact</li>
          </ul>
        </div>

        {/* Social Section */}
        <div>
          <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
          <div className="flex space-x-4 text-xl">
            <FaFacebook className="hover:text-yellow-300 cursor-pointer transition" />
            <FaInstagram className="hover:text-yellow-300 cursor-pointer transition" />
            <FaTwitter className="hover:text-yellow-300 cursor-pointer transition" />
            <FaGithub className="hover:text-yellow-300 cursor-pointer transition" />
          </div>
        </div>

      </div>

      {/* Bottom Section */}
      <div className="bg-orange-900 text-center py-4 text-sm">
        &copy; {new Date().getFullYear()} Recipe Management App. All rights reserved.
      </div>
    </footer>
  );
}