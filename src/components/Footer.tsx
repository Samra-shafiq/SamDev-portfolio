export default function Footer() {
  return (
    <footer className="py-12 border-t border-border/50 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-xl font-display font-bold tracking-tighter">
            Samra<span className="text-muted-foreground">.</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Samra. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs uppercase tracking-widest font-bold text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-xs uppercase tracking-widest font-bold text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
