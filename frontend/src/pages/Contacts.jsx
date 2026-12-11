function Contacts() {
  const contacts = [
    {
      name: "National Emergency Number",
      number: "112",
      icon: "🚨",
      description: "For police, fire and medical emergencies.",
    },
    {
      name: "Police",
      number: "100",
      icon: "👮",
      description: "Contact the police for immediate assistance.",
    },
    {
      name: "Fire Department",
      number: "101",
      icon: "🔥",
      description: "Report fires and request fire emergency services.",
    },
    {
      name: "Ambulance",
      number: "108",
      icon: "🚑",
      description: "Request emergency medical assistance.",
    },
  ];

  return (
    <div className="page-container">
      <p className="section-tag">EMERGENCY SUPPORT</p>

      <h1>Emergency Contacts</h1>

      <p>
        Keep these important emergency numbers accessible during
        disaster situations.
      </p>

      <div className="contacts-grid">
        {contacts.map((contact) => (
          <div className="contact-card" key={contact.number}>
            <span className="contact-icon">{contact.icon}</span>

            <h2>{contact.name}</h2>

            <a
              href={`tel:${contact.number}`}
              className="contact-number"
            >
              {contact.number}
            </a>

            <p>{contact.description}</p>

            <a
              href={`tel:${contact.number}`}
              className="call-button"
            >
              Call Now
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Contacts;