import { contact } from "./contactData";

function FootFooter() {
  return (
    <div className="text-xs py-3 border-t border-gray-700 flex justify-center space-x-1">
      <span>Powered by</span>
      <a
        href={contact.email}
        target="_blank"
        className=" underline underline-offset-2"
      >
        Omar Emad
      </a>
    </div>
  );
}

export default FootFooter;
