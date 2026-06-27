package com.cloud.project;

import java.util.List;

public class Main {

    public static void main(String[] args) {

        String fileName = "results.csv";
        ResultExporter.writeHeader(fileName);

        runExperiment(
                "Low Latency",
                ScenarioGenerator.generateLowLatencyTasks(50),
                ScenarioGenerator.createLowLatencyVMs(),
                fileName
        );

        runExperiment(
                "High Latency",
                ScenarioGenerator.generateHighLatencyTasks(50),
                ScenarioGenerator.createHighLatencyVMs(),
                fileName
        );

        runExperiment(
                "Mixed Latency",
                ScenarioGenerator.generateMixedLatencyTasks(100),
                ScenarioGenerator.createMixedLatencyVMs(),
                fileName
        );

        System.out.println("\nResults exported to " + fileName);
    }

    private static void runExperiment(String scenarioName, List<TaskData> tasks, List<VmData> vms, String fileName) {
        System.out.println("\n====================================");
        System.out.println("Scenario: " + scenarioName);
        System.out.println("====================================");

        SimulationResult hlgoResult =
                HLGOScheduler.schedule(tasks, ScenarioGenerator.cloneVMs(vms));

        SimulationResult networkResult =
                NetworkAwareScheduler.schedule(tasks, ScenarioGenerator.cloneVMs(vms));

        System.out.println(hlgoResult);
        System.out.println(networkResult);

        ResultExporter.appendResult(fileName, scenarioName, hlgoResult);
        ResultExporter.appendResult(fileName, scenarioName, networkResult);
    }
}