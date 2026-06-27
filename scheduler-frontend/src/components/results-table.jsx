"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";
import { Trophy } from "lucide-react";

export function ResultsTable({ results, winner }) {
  if (!results || results.length === 0) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Simulation Results</CardTitle>

        <CardDescription>
          Comparison of scheduling algorithms for the selected scenario
        </CardDescription>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Algorithm</TableHead>
              <TableHead>Makespan</TableHead>
              <TableHead>Avg Waiting</TableHead>
              <TableHead>Priority Waiting</TableHead>
              <TableHead>Throughput</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {results.map((row) => (
              <TableRow
                key={row.algorithm}
                className={
                  row.algorithm === winner?.algorithm
                    ? "bg-green-500/10"
                    : ""
                }
              >
                <TableCell className="font-medium">
                  {row.algorithm}
                </TableCell>

                <TableCell>
                  {row.makespan.toFixed(2)} sec
                </TableCell>

                <TableCell>
                  {row.averageWaitingTime.toFixed(2)} ms
                </TableCell>

                <TableCell>
                  {row.priorityWaiting.toFixed(2)} ms
                </TableCell>

                <TableCell>
                  {row.throughput.toFixed(3)} tasks/sec
                </TableCell>

                <TableCell>
                  {row.algorithm === winner?.algorithm ? (
                    <Badge className="bg-green-600">
                      <Trophy className="mr-1 h-3 w-3" />
                      Winner
                    </Badge>
                  ) : (
                    <Badge variant="outline">
                      Compared
                    </Badge>
                  )}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}