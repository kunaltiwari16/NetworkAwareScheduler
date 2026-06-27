import { useEffect, useMemo, useState } from "react";

import { SidebarProvider } from "@/components/ui/sidebar";
import { Badge } from "@/components/ui/badge";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@/components/ui/toggle-group";

import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { ThemeToggle } from "@/components/theme-toggle";

import { SectionCards } from "@/components/section-cards";
import { ChartAreaInteractive } from "@/components/chart-area-interactive";
import { ResultsTable } from "@/components/results-table";
import { RunSimulationButton } from "@/components/run-simulation-button";

import { loadResults } from "@/services/csvService";

import {
  getScenarios,
  getScenarioData,
  getWinner,
} from "@/utils/dashboardUtils";

function App() {
  const [results, setResults] = useState([]);
  const [scenario, setScenario] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    refreshResults();
  }, []);

  async function refreshResults() {
    setLoading(true);

    const data = await loadResults();

    setResults(data);

    if (data.length > 0) {
      setScenario((prev) => prev || data[0].scenario);
    }

    setLoading(false);
  }

  const scenarios = useMemo(
    () => getScenarios(results),
    [results]
  );

  const scenarioData = useMemo(
    () => getScenarioData(results, scenario),
    [results, scenario]
  );

  const winner = useMemo(
    () => getWinner(scenarioData),
    [scenarioData]
  );

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center text-lg font-semibold">
        Loading Dashboard...
      </div>
    );
  }

  return (
    <SidebarProvider>
      <AppSidebar />

      <main className="flex min-h-screen flex-1 flex-col bg-background">
        <SiteHeader />

        <div className="flex flex-1 flex-col gap-6 p-6">

          {/* Hero */}

          <div className="rounded-2xl border bg-card p-8 shadow-sm">

            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">

              <div>

                <h1 className="text-4xl font-bold tracking-tight">
                  ☁ Cloud Scheduler Analytics
                </h1>

                <p className="mt-3 text-lg text-muted-foreground">
                  Network-Aware Priority Based Task Scheduling Optimization
                </p>

                <div className="mt-5 flex flex-wrap gap-2">

                  <Badge variant="secondary">
                    Cloud Simulation
                  </Badge>

                  <Badge variant="secondary">
                    CSV Analytics
                  </Badge>

                  <Badge variant="secondary">
                    Scenario: {scenario}
                  </Badge>

                  <Badge variant="secondary">
                    4 Metrics
                  </Badge>

                </div>

              </div>

              <div className="flex items-center gap-3">

                <ThemeToggle />

<ToggleGroup
  type="single"
  value={scenario}
  onValueChange={(value) => {
    if (value) setScenario(value);
  }}
  variant="outline"
  className="rounded-lg border"
>
  {scenarios.map((item) => (
    <ToggleGroupItem
      key={item}
      value={item}
      className="px-5"
    >
      {item}
    </ToggleGroupItem>
  ))}
</ToggleGroup>

                <RunSimulationButton
                  onComplete={refreshResults}
                />

              </div>

            </div>

          </div>

          {/* KPI */}

          <SectionCards winner={winner} />

          {/* Chart */}

          <ChartAreaInteractive
            data={scenarioData}
          />

          {/* Results */}

          <ResultsTable
            results={scenarioData}
            winner={winner}
          />

        </div>
      </main>
    </SidebarProvider>
  );
}

export default App;