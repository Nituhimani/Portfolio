export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200">
      <div className="container mx-auto py-8 text-center text-sm text-slate-600">
        <p>
          © {new Date().getFullYear()} Himani Priyadarshini. Built with Next.js · Deployed on Vercel
        </p>
      </div>
    </footer>
  );
}


