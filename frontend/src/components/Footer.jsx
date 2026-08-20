import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="text-center px-5 py-8 bg-[var(--colors-ui-base)] text-[var(--colors-text)] shadow-[var(--shadow)] transition-colors duration-200">
      <div className="grid grid-cols-3 gap-4">
        {/* Customer Support */}
        <div>
          <h3 className="mb-3 text-sm font-bold">
            Customer <br /> Support
          </h3>
          <ul className="space-y-1">
            <li>
              <Link className="hover:underline" to="#">
                FAQs
              </Link>
            </li>
            <li>
              <Link className="hover:underline" to="#">
                Shipping & Returns
              </Link>
            </li>
            <li>
              <Link className="hover:underline" to="#">
                Order Tracking
              </Link>
            </li>
            <li>
              <Link className="hover:underline" to="#">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Media */}
        <div>
          <h3 className="mb-3 text-sm font-bold">Follow Us</h3>
          <ul className="space-y-1">
            <li>
              <Link className="hover:underline" to="#">
                Facebook
              </Link>
            </li>
            <li>
              <Link className="hover:underline" to="#">
                Instagram
              </Link>
            </li>
            <li>
              <Link className="hover:underline" to="#">
                Twitter
              </Link>
            </li>
            <li>
              <Link className="hover:underline" to="#">
                LinkedIn
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Information */}
        <div>
          <h3 className="mb-3 text-sm font-bold">Contact Us</h3>
          <p>Email: shapovalovyan_88@mail.ru</p>
          <p>Phone: +1 234 567 890</p>
          <p>Address: 18 Broad Street, New York, NY 10005</p>
        </div>
      </div>

      {/* Нижняя часть с копирайтом */}
      <div className="text-center mt-7 text-[var(--colors-text)] opacity-70">
        <p>&copy; 2025 YourStore. All rights reserved.</p>
      </div>
    </footer>
  );
}

export default Footer;
