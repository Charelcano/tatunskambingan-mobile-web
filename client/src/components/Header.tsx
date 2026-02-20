import { ChefHat } from "lucide-react";

export default function Header() {
  return (
    <header className="bg-primary text-primary-foreground py-4 shadow-md">
      <div className="container flex items-center justify-center gap-3">
        <div className="bg-primary-foreground p-2 rounded-full">
          <ChefHat size={28} className="text-primary" />
        </div>
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Tatun's Kambingan</h1>
          <p className="text-sm text-primary-foreground/80">
            Authentic Filipino Cuisine
          </p>
        </div>
      </div>
    </header>
  );
}
