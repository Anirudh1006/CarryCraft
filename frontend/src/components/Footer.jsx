export default function Footer() {
  return (
    <footer className="bg-ink text-cream/70 mt-20">
      <div className="max-w-6xl mx-auto px-5 py-10 flex flex-col md:flex-row justify-between gap-4">
        <p className="font-display text-lg text-cream">CarryCraft</p>
        <p className="font-body text-sm">Built for people who go places. © {new Date().getFullYear()}</p>
      </div>
    </footer>
  );
}
