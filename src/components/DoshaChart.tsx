import { PieChart, Pie, Cell, ResponsiveContainer, Legend } from "recharts";

interface Props {
  vata: number;
  pitta: number;
  kapha: number;
}

const COLORS = {
  Vata: "hsl(210, 70%, 70%)",
  Pitta: "hsl(45, 90%, 65%)",
  Kapha: "hsl(330, 60%, 72%)",
};

const DoshaChart = ({ vata, pitta, kapha }: Props) => {
  const data = [
    { name: "Vata", value: vata },
    { name: "Pitta", value: pitta },
    { name: "Kapha", value: kapha },
  ];

  return (
    <div className="bg-card rounded-2xl p-5 shadow-[var(--shadow-card)] h-full">
      <h3 className="font-display font-semibold text-foreground text-center mb-2">Your Dosha Balance</h3>
      <p className="text-xs text-muted-foreground text-center mb-4">Based on your Prakriti analysis</p>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={4}
            dataKey="value"
            strokeWidth={0}
          >
            {data.map((entry) => (
              <Cell key={entry.name} fill={COLORS[entry.name as keyof typeof COLORS]} />
            ))}
          </Pie>
          <Legend
            formatter={(value: string) => (
              <span className="text-xs text-foreground">{value}</span>
            )}
          />
        </PieChart>
      </ResponsiveContainer>

      <div className="space-y-2 mt-4">
        {data.map((d) => (
          <div key={d.name} className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: COLORS[d.name as keyof typeof COLORS] }}
              />
              <span className="text-foreground">{d.name}</span>
            </div>
            <span className="font-semibold text-foreground">{d.value}%</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DoshaChart;
