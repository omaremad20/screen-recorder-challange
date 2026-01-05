function ContactLink({ contactData }) {
  return (
    <li className="cursor-pointer w-fit">
      <a
        href={contactData.to}
        aria-label={contactData.title}
        title={contactData.title}
        target="_blank"
      >
        {contactData.icon}
      </a>
    </li>
  );
}

export default ContactLink;
