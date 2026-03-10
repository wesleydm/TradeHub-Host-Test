export default function WhatsAppWidget() {
  return (
    <a
      href="https://wa.me/2349018214632?text=Hello%20TradeHub%2C%20I%20need%20help"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-[9999] group flex flex-col items-end gap-2"
      aria-label="Chat on WhatsApp"
    >
      <span className="opacity-0 group-hover:opacity-100 transition-all duration-300 bg-obsidian text-white text-sm px-4 py-2 rounded-2xl shadow-lg whitespace-nowrap pointer-events-none">
        Chat with us on WhatsApp 💬
      </span>
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-transform duration-300"
        style={{ background: 'linear-gradient(135deg,#25d366 0%,#128c7e 100%)', animation: 'whatsapp-pulse 2.5s infinite' }}
      >
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" className="w-9 h-9" fill="white">
          <path d="M16.002 2C8.28 2 2 8.28 2 16c0 2.45.644 4.74 1.76 6.73L2 30l7.47-1.73A13.94 13.94 0 0016 30c7.72 0 14-6.28 14-14S23.72 2 16.002 2zm0 25.4c-2.15 0-4.17-.57-5.9-1.56l-.42-.25-4.44 1.03 1.06-4.3-.27-.44A11.34 11.34 0 014.6 16c0-6.28 5.12-11.4 11.4-11.4 6.28 0 11.4 5.12 11.4 11.4 0 6.28-5.12 11.4-11.4 11.4zm6.25-8.5c-.34-.17-2.02-1-2.34-.11-.32.88-1.25 1.56-1.35 1.77-.1.22-.41.28-.75.1a9.37 9.37 0 01-2.76-1.7 8.95 8.95 0 01-1.91-2.37c-.2-.35 0-.54.15-.7.14-.15.34-.38.5-.57.17-.19.22-.32.33-.54.11-.22.05-.41-.03-.57-.08-.17-.73-1.76-1-2.41-.26-.63-.53-.54-.73-.55l-.62-.01c-.22 0-.57.08-.87.41-.3.32-1.13 1.1-1.13 2.68 0 1.58 1.16 3.1 1.32 3.31.17.22 2.27 3.46 5.49 4.86 3.22 1.39 3.22.93 3.8.87.58-.06 1.87-.77 2.14-1.5.27-.74.27-1.37.18-1.5-.08-.14-.3-.22-.63-.39z"/>
        </svg>
      </div>
    </a>
  );
}
