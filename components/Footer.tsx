
export default function Footer() {
  return (
    <footer className="bg-slate-900 py-6 text-white text-center">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-slate-400">
          &copy; {new Date().getFullYear()} Ramatoulaye Daffé. Tous droits réservés.
        </p>
        <p className="mt-2 text-slate-400">
          Développé avec ❤️ en utilisant Next.js et Tailwind CSS.
       </p>
      </div>
    </footer>
  );
}