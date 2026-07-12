import React from "react";
import "./App.css";
import Header from "./components/Header/Header";
import LineChartHandler from "./components/LineChart/LineChart"
import AreaChartHandler from "./components/AreaChart/AreaChart";

function App() {
  return (
    <div className="wrapper">
      <Header></Header>
      <LineChartHandler></LineChartHandler>
      <AreaChartHandler></AreaChartHandler>
    </div>
  );
}

export default App;
