function Map() {
  return (
    <div className="map max-w-7xl mx-auto px-4 py-10">
      <iframe
        src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d218.91734293847347!2d77.3599742!3d28.6094506!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce52b021da8a7%3A0x8e3a1a0eacab3183!2sPIZZA%20DOT%20IN!5e0!3m2!1sen!2sin!4v1763048394872!5m2!1sen!2sin"
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-180 sm:h-150 rounded-lg invert-100 border-0"
      ></iframe>
    </div>
  );
}

export default Map;
