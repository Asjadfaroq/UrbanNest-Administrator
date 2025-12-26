import React from "react";
import { Chart as ChartJS, defaults } from "chart.js/auto";
import { Bar } from "react-chartjs-2";
import { Card, CardContent, Typography } from "@mui/material";

defaults.maintainAspectRatio = false;
defaults.responsive = true;
const BuyerChart = (props) => {
  return (
    <>
      <Card {...props}>
        <CardContent>
          <div style={{ height: "39vh" }}>
            {" "}
            {/* Adjust the height here */}
            <Bar
              data={{
                labels: ["LAHORE", "ISLAMABAD", "KARACHI"],
                datasets: [
                  {
                    label: "Revenue",
                    data: [200, 300, 400],
                    backgroundColor: [
                      "rgba(51, 51, 51, 0.7)",
                      "rgba(204, 204, 204, 1)",
                      "rgba(26, 26, 26, 0.2)",
                    ],
                  },
                ],
              }}
              options={{
                maintainAspectRatio: false,
                scales: {
                  y: {
                    beginAtZero: true,
                  },
                },
                responsive: true,
              }}
            />
          </div>
        </CardContent>
      </Card>
    </>
  );
};

export default BuyerChart;
