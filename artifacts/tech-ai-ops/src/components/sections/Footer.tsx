import logoPath from "@assets/1001354756_1778413361154.png";

export function Footer() {
  return (
    <footer className="bg-white py-12 border-t border-gray-100">
      <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-2">
          <img src={logoPath} alt="Tech AI Ops Logo" className="h-10 object-contain" />
        </div>
        
        <div className="flex gap-6 text-sm font-medium text-muted-foreground">
          <a href="#about" className="hover:text-primary transition-colors">About</a>
          <a href="#services" className="hover:text-primary transition-colors">Services</a>
          <a href="#portfolio" className="hover:text-primary transition-colors">Portfolio</a>
        </div>

        <div className="text-sm text-muted-foreground">
          &copy; 2026 Tech AI Ops. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
