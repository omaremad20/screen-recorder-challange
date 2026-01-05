import { links } from "../features/footer/contactData.jsx";
import ContactLink from "../features/footer/ContactLink.jsx";
import FootFooter from "../features/footer/FootFooter.jsx";

function Footer() {
  return (
    <footer
      id="contact-me"
      className="bg-linear-to-l from-gray-800 via-gray-900 space-y-2 to-gray-950 p-4 pb-0 text-white shadow border-t border-t-gray-800/50"
    >
      <div className="flex items-center justify-center flex-col space-y-3">
        <p className="text-2xl text-gray-100 italic">Get In Touch </p>
        <ul className="space-x-3 flex items-center ">
          {links.map((link) => (
            <ContactLink key={link.to} contactData={link} />
          ))}
        </ul>
      </div>
      <FootFooter />
    </footer>
  );
}

export default Footer;
