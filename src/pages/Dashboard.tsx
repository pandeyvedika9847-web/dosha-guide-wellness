import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DoshaChart from "@/components/DoshaChart";
import Suggestions from "@/components/Suggestions";
import AyurvedaBot from "@/components/AyurvedaBot";
import DominantDoshaCard from "@/components/DominantDoshaCard";
import SidebarMenu from "@/components/SidebarMenu";
import { Leaf, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";

type DoshaData = { vata: number; pitta: number; kapha: number };

const Dashboard = () => {
  const navigate = useNavigate();
  const [dosha, setDosha] = useState<DoshaData>({ vata: 33, pitta: 33, kapha: 34 });
  const [userName, setUserName] = useState("User");

  useEffect(() => {
    const doshaStr = localStorage.getItem("ayur_dosha");
    const userStr = localStorage.getItem("ayur_user");
    if (!doshaStr) {
      navigate("/");
      return;
    }
    setDosha(JSON.parse(doshaStr));
    if (userStr) setUserName(JSON.parse(userStr).name);
  }, [navigate]);

  const dominant = Object.entries(dosha).sort((a, b) => b[1] - a[1])[0][0];

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <SidebarMenu />
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <Leaf className="w-4 h-4 text-primary" />
              </div>
              <span className="font-display font-bold text-lg text-foreground">AyurVeda</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground hidden sm:block">Namaste, {userName}</span>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                localStorage.clear();
                navigate("/");
              }}
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {/* Dominant Dosha Card - full width */}
        <DominantDoshaCard dominant={dominant} vata={dosha.vata} pitta={dosha.pitta} kapha={dosha.kapha} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Left - Dosha Chart */}
          <div className="lg:col-span-3 animate-fade-in">
            <DoshaChart vata={dosha.vata} pitta={dosha.pitta} kapha={dosha.kapha} />
          </div>

          {/* Center - Suggestions */}
          <div className="lg:col-span-5 animate-fade-in" style={{ animationDelay: "0.1s" }}>
            <Suggestions dominant={dominant} />
          </div>

          {/* Right - Bot */}
          <div className="lg:col-span-4 animate-fade-in" style={{ animationDelay: "0.2s" }}>
            <AyurvedaBot />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
