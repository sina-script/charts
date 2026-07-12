import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from "recharts";

import styles from "./AreaChart.module.css"

function AreaChartHnadler() {
const data = [
  { subject: "Learning", Django: 14, Laravel: 16 },
  { subject: "Built-in Features", Django: 18, Laravel: 16 },
  { subject: "Admin Panel", Django: 20, Laravel: 16 },
  { subject: "Default Security", Django: 18, Laravel: 16 },
  { subject: "Ecosystem", Django: 16, Laravel: 18 },
];

  return (
    <div className={styles.chartWrapper}>
      <h2 style={{textAlign:"center"}}><span style={{color:"red"}}>Django</span><span style={{color:"white"}}> VS </span><span style={{color:"blueviolet"}}>Laravel</span></h2>
      <ResponsiveContainer width="100%" height={350}>
        <AreaChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="subject" />
          <YAxis domain={[0, 20]} />
          <Tooltip />
                    <Area
            type="monotone"
            dataKey="Django"
            stroke="blueviolet"
            fill="blueviolet"
            fillOpacity={0.3}
          />
                   <Area
            type="monotone"
            dataKey="Laravel"
            stroke="red"
            fill="red"
            fillOpacity={0.3}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AreaChartHnadler;
