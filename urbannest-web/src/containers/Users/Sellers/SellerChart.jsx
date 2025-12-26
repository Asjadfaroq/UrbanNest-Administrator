import { Card, CardContent } from "@mui/material";
import React from "react";
import { Line } from "react-chartjs-2";

const SellerChart = (props) => {
  const data = {
    labels: ["January", "February", "March", "April", "May", "June", "July"],
    datasets: [
      {
        label: "Sample Data",
        data: [65, 59, 80, 81, 56, 55, 40],
        fill: false,
        borderColor: "rgba(128,128,128,1)", // Grey color
        tension: 0.1,
      },
    ],
  };

  // Options for the chart
  const options = {
    responsive: true,
    maintainAspectRatio: false,
  };

  return (
    <>
      <Card {...props}>
        <CardContent>
          <div style={{ height: "26vh" }}>
            <Line data={data} options={options} />
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default SellerChart;
