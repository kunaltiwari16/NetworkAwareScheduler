"use client";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
  Tooltip,
  XAxis,
  YAxis,
  Legend,
} from "recharts";

export function ChartAreaInteractive({ data }) {
  if (!data || data.length === 0) return null;

  const chartData = [
    {
      metric: "Makespan",
      HLGO: data.find(d => d.algorithm === "HLGO")?.makespan,
      Network: data.find(d => d.algorithm !== "HLGO")?.makespan,
    },
    {
      metric: "Avg Waiting",
      HLGO: data.find(d => d.algorithm === "HLGO")?.averageWaitingTime,
      Network: data.find(d => d.algorithm !== "HLGO")?.averageWaitingTime,
    },
    {
      metric: "Priority Waiting",
      HLGO: data.find(d => d.algorithm === "HLGO")?.priorityWaiting,
      Network: data.find(d => d.algorithm !== "HLGO")?.priorityWaiting,
    },
    {
      metric: "Throughput",
      HLGO: data.find(d => d.algorithm === "HLGO")?.throughput,
      Network: data.find(d => d.algorithm !== "HLGO")?.throughput,
    },
  ];

  return (
    <Card>

      <CardHeader>

        <CardTitle>
          Algorithm Comparison
        </CardTitle>

        <CardDescription>
          Performance comparison for the selected scenario
        </CardDescription>

      </CardHeader>

      <CardContent>

        <ResponsiveContainer width="100%" height={420}>

          <BarChart data={chartData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="metric" />

            <YAxis />

            <Tooltip />

            <Legend />

            <Bar
              dataKey="HLGO"
              fill="#3b82f6"
              radius={[6,6,0,0]}
            />

            <Bar
              dataKey="Network"
              fill="#22c55e"
              radius={[6,6,0,0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </CardContent>

    </Card>
  );
}