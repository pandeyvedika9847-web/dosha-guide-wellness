import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Menu, Wind, Flame, Droplets, Home, Leaf, Info } from "lucide-react";

const SidebarMenu = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  const goTo = (path: string) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button variant="ghost" size="icon" className="mr-1">
          <Menu className="w-5 h-5" />
        </Button>
      </SheetTrigger>
      <SheetContent side="left" className="w-72 bg-background p-0">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
              <Leaf className="w-5 h-5 text-primary" />
            </div>
            <div>
              <h2 className="font-display font-bold text-foreground">AyurVeda</h2>
              <p className="text-xs text-muted-foreground">Your wellness guide</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-1">
          <NavItem icon={<Home className="w-4 h-4" />} label="Dashboard" onClick={() => goTo("/dashboard")} />

          <div className="pt-4 pb-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3">Doshas</p>
          </div>

          <NavItem
            icon={<Wind className="w-4 h-4" style={{ color: "hsl(210, 70%, 70%)" }} />}
            label="Vata (Air + Ether)"
            subtitle="Movement & Creativity"
            onClick={() => goTo("/dosha/vata")}
          />
          <NavItem
            icon={<Flame className="w-4 h-4" style={{ color: "hsl(45, 90%, 65%)" }} />}
            label="Pitta (Fire + Water)"
            subtitle="Metabolism & Intelligence"
            onClick={() => goTo("/dosha/pitta")}
          />
          <NavItem
            icon={<Droplets className="w-4 h-4" style={{ color: "hsl(330, 60%, 72%)" }} />}
            label="Kapha (Earth + Water)"
            subtitle="Structure & Stability"
            onClick={() => goTo("/dosha/kapha")}
          />

          <div className="pt-4 pb-2">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-3">Learn More</p>
          </div>

          <NavItem icon={<Info className="w-4 h-4" />} label="About Ayurveda" onClick={() => goTo("/about")} />
        </nav>
      </SheetContent>
    </Sheet>
  );
};

const NavItem = ({
  icon,
  label,
  subtitle,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  subtitle?: string;
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg hover:bg-accent transition-colors text-left"
  >
    {icon}
    <div>
      <p className="text-sm font-medium text-foreground">{label}</p>
      {subtitle && <p className="text-xs text-muted-foreground">{subtitle}</p>}
    </div>
  </button>
);

export default SidebarMenu;
