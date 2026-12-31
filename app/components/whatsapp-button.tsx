const whatsappUrl = "https://wa.me/message/4VEU35AL4QY7N1";

export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chatea con nosotros por WhatsApp"
      title="Chatea con nosotros por WhatsApp"
      className="fixed bottom-4 right-4 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E] sm:bottom-6 sm:right-6"
    >
      <svg
        viewBox="0 0 32 32"
        className="h-8 w-8"
        fill="currentColor"
        aria-hidden="true"
      >
        <path d="M16.04 3C8.89 3 3.07 8.79 3.07 15.91c0 2.28.6 4.5 1.74 6.46L3 29l6.82-1.78a13.04 13.04 0 0 0 6.21 1.57h.01c7.15 0 12.97-5.8 12.97-12.92A12.82 12.82 0 0 0 25.2 6.7 12.9 12.9 0 0 0 16.04 3Zm0 23.6h-.01c-1.94 0-3.84-.52-5.5-1.5l-.4-.24-4.05 1.06 1.08-3.94-.26-.4a10.7 10.7 0 0 1-1.65-5.67c0-5.94 4.86-10.77 10.84-10.77 2.9 0 5.62 1.12 7.67 3.16a10.67 10.67 0 0 1 3.18 7.62c0 5.94-4.86 10.77-10.9 10.77Zm5.95-8.06c-.33-.16-1.94-.95-2.24-1.06-.3-.11-.52-.16-.74.16-.22.33-.85 1.06-1.04 1.28-.19.22-.38.25-.71.08-.33-.16-1.39-.51-2.65-1.63-.98-.87-1.64-1.94-1.83-2.27-.19-.33-.02-.5.14-.66.15-.14.33-.38.49-.57.16-.19.22-.33.33-.55.11-.22.06-.41-.03-.57-.08-.16-.74-1.77-1.01-2.43-.27-.64-.54-.55-.74-.56h-.63c-.22 0-.57.08-.87.41-.3.33-1.14 1.11-1.14 2.71s1.17 3.14 1.33 3.36c.16.22 2.3 3.5 5.57 4.9.78.33 1.39.54 1.86.69.78.25 1.49.21 2.05.13.63-.09 1.94-.79 2.22-1.55.27-.77.27-1.42.19-1.55-.08-.14-.3-.22-.63-.38Z" />
      </svg>
    </a>
  );
}
