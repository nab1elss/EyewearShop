export default function Footer() {
  return (
    <footer className="border-t mt-32 py-10 text-center text-sm text-gray-500">
      <div className="max-w-4xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-4 md:mb-0">
            <p>© 2026 Berkah Lens. All rights reserved.</p>
          </div>
          <div className="flex space-x-6">
            <a
              href="https://wa.me/6282120810435?text=Halo%20saya%20ingin%20konsultasi%20tentang%20kacamata"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-green-600 transition"
            >
              <i className="bi bi-whatsapp text-xl"></i>
            </a>
            <a
              href="https://www.instagram.com/berkahlens"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-pink-600 transition"
            >
              <i className="bi bi-instagram text-xl"></i>
            </a>
            <a
              href="https://www.facebook.com/optikberkahlens"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-blue-600 transition"
            >
              <i className="bi bi-facebook text-xl"></i>
            </a>
            <a
              href="https://www.tiktok.com/berkahlens"
              target="_blank"
              rel="noreferrer"
              className="text-gray-500 hover:text-blue-400 transition"
            >
              <i className="bi bi-tiktok text-xl"></i>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
