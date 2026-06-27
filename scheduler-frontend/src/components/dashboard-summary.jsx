import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export function DashboardSummary({ winner, scenario }) {
  if (!winner) return null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Simulation Summary</CardTitle>
      </CardHeader>

      <CardContent className="space-y-3 text-sm">

        <div>
          <strong>Scenario:</strong> {scenario}
        </div>

        <div>
          <strong>Winning Algorithm:</strong> {winner.algorithm}
        </div>

        <div>
          <strong>Makespan:</strong> {winner.makespan.toFixed(2)}
        </div>

        <div>
          <strong>Average Waiting:</strong> {winner.averageWaitingTime.toFixed(2)}
        </div>

        <div>
          <strong>Throughput:</strong> {winner.throughput.toFixed(3)}
        </div>

      </CardContent>
    </Card>
  );
}