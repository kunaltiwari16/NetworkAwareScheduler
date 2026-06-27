package com.cloud.project;

import java.io.FileWriter;
import java.io.IOException;

public class ResultExporter {

    public static void writeHeader(String fileName) {
        try (FileWriter writer = new FileWriter(fileName)) {
            writer.write("Scenario,Algorithm,Makespan,AverageWaitingTime,PriorityWeightedWaitingTime,Throughput\n");
        } catch (IOException e) {
            System.out.println("Error writing CSV header: " + e.getMessage());
        }
    }

    public static void appendResult(String fileName, String scenarioName, SimulationResult result) {
        try (FileWriter writer = new FileWriter(fileName, true)) {
            writer.write(
                    scenarioName + "," +
                            result.getAlgorithmName() + "," +
                            result.getMakespan() + "," +
                            result.getAverageWaitingTime() + "," +
                            result.getPriorityWeightedWaitingTime() + "," +
                            result.getThroughput() + "\n"
            );
        } catch (IOException e) {
            System.out.println("Error appending result to CSV: " + e.getMessage());
        }
    }
}