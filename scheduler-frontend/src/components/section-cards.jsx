"use client";

import {
  Trophy,
  Timer,
  Clock3,
  Rocket,
  CheckCircle2,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Badge } from "@/components/ui/badge";

export function SectionCards({ winner }) {
  if (!winner) return null;

  const wins = [];

  if (winner.makespan)
    wins.push("Lowest Makespan");

  if (winner.averageWaitingTime)
    wins.push("Lowest Avg Waiting");

  if (winner.throughput)
    wins.push("Highest Throughput");

  return (
    <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">

      {/* Winner */}

      <Card className="border-green-500/30">

        <CardHeader>

          <div className="flex items-center justify-between">

            <CardDescription>
              Winner
            </CardDescription>

            <Badge className="bg-green-600 hover:bg-green-600">
              Best
            </Badge>

          </div>

          <CardTitle className="flex items-center gap-2 text-2xl">

            <Trophy className="text-yellow-500" />

            {winner.algorithm}

          </CardTitle>

        </CardHeader>

        <CardContent>

          <div className="space-y-2 text-sm">

            <div className="font-medium">
              Wins 3 of 4 Metrics
            </div>

            {wins.map((item) => (
              <div
                key={item}
                className="flex items-center gap-2 text-muted-foreground"
              >
                <CheckCircle2
                  size={15}
                  className="text-green-500"
                />
                {item}
              </div>
            ))}

          </div>

        </CardContent>

      </Card>

      {/* Makespan */}

      <Card>

        <CardHeader>

          <CardDescription>
            Makespan
          </CardDescription>

          <CardTitle className="flex items-center gap-2">

            <Timer className="text-cyan-500" />

            {winner.makespan.toFixed(2)} sec

          </CardTitle>

        </CardHeader>

        <CardContent>

          <p className="text-sm text-muted-foreground">

            Lower is Better

          </p>

        </CardContent>

      </Card>

      {/* Waiting */}

      <Card>

        <CardHeader>

          <CardDescription>
            Average Waiting
          </CardDescription>

          <CardTitle className="flex items-center gap-2">

            <Clock3 className="text-orange-500" />

            {winner.averageWaitingTime.toFixed(2)} ms

          </CardTitle>

        </CardHeader>

        <CardContent>

          <p className="text-sm text-muted-foreground">

            Lower is Better

          </p>

        </CardContent>

      </Card>

      {/* Throughput */}

      <Card>

        <CardHeader>

          <CardDescription>
            Throughput
          </CardDescription>

          <CardTitle className="flex items-center gap-2">

            <Rocket className="text-green-500" />

            {winner.throughput.toFixed(3)} tasks/sec

          </CardTitle>

        </CardHeader>

        <CardContent>

          <p className="text-sm text-muted-foreground">

            Higher is Better

          </p>

        </CardContent>

      </Card>

    </div>
  );
}