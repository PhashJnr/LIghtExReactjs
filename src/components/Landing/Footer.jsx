import FooterLogo from "../../assets/Logo/LightEXFooterLogo.svg";
import facebook from "../../assets/icons/facebook.svg";
import instagram from "../../assets/icons/instagram.svg";
import arrowRight from "../../assets/icons/arrowright2.svg";

function Footer() {
  return (
    <footer className="bg-[#070707] text-white border-t border-[#3A3A3A] px-4 sm:px-8 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Logo & Socials */}
        <div>
          <img src={FooterLogo} alt="LightEx logo" className="w-32" />
          <div className="flex gap-4 my-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={facebook} alt="Facebook" className="w-6 h-6" />
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src={instagram} alt="Instagram" className="w-6 h-6" />
            </a>
          </div>
          <p className="text-sm text-[#A1A1AA]">
            © 2024 LightEx. All rights reserved.
          </p>
        </div>

        {/* Legals */}
        <div>
          <h3 className="font-semibold text-lg mb-3">LEGALS</h3>
          <ul className="space-y-2 text-[#D4D4D8] text-sm">
            <li>
              <a href="#">Privacy Policy</a>
            </li>
            <li>
              <a href="#">Terms of Service</a>
            </li>
          </ul>
        </div>

        {/* More */}
        <div>
          <h3 className="font-semibold text-lg mb-3">MORE</h3>
          <ul className="space-y-2 text-[#D4D4D8] text-sm">
            <li>
              <a href="#">About Us</a>
            </li>
            <li>
              <a href="#">Contact Us</a>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="font-semibold text-lg mb-4">
            Subscribe to our newsletter
          </h3>
          <form className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            <input
              type="email"
              placeholder="Enter your e-mail"
              className="w-full sm:w-auto flex-1 px-4 py-3 rounded-lg text-black bg-white placeholder:text-[#6B7280]"
            />
            <button
              type="submit"
              className="bg-[#79C942] p-3 rounded-full flex items-center justify-center"
              aria-label="Subscribe"
            >
              <img src={arrowRight} alt="Submit" className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
