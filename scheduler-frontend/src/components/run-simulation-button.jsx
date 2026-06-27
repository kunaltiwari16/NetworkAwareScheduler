import { useState } from "react";
import { Play, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

export function RunSimulationButton({ onComplete }) {
  const [running, setRunning] = useState(false);

  async function handleRun() {
    setRunning(true);

    toast.loading("Executing cloud scheduler...", {
      id: "simulation",
    });

    // Simulate scheduler execution
    await new Promise((resolve) => setTimeout(resolve, 2000));

    // Refresh dashboard
    if (onComplete) {
      await onComplete();
    }

    setRunning(false);

    toast.success("Scheduling completed. Dashboard updated.", {
      id: "simulation",
    });
  }

  return (
    <Button
      onClick={handleRun}
      disabled={running}
      className="min-w-[200px]"
    >
      {running ? (
        <>
          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          Executing...
        </>
      ) : (
        <>
          <Play className="mr-2 h-4 w-4" />
          Run Simulation
        </>
      )}
    </Button>
  );
}