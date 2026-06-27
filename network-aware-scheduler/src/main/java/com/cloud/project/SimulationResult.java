package com.cloud.project;

public class SimulationResult {
    private final String algorithmName;
    private final double makespan;
    private final double averageWaitingTime;
    private final double priorityWeightedWaitingTime;
    private final double throughput;

    public SimulationResult(String algorithmName,
                            double makespan,
                            double averageWaitingTime,
                            double priorityWeightedWaitingTime,
                            double throughput) {
        this.algorithmName = algorithmName;
        this.makespan = makespan;
        this.averageWaitingTime = averageWaitingTime;
        this.priorityWeightedWaitingTime = priorityWeightedWaitingTime;
        this.throughput = throughput;
    }

    public String getAlgorithmName() {
        return algorithmName;
    }

    public double getMakespan() {
        return makespan;
    }

    public double getAverageWaitingTime() {
        return averageWaitingTime;
    }

    public double getPriorityWeightedWaitingTime() {
        return priorityWeightedWaitingTime;
    }

    public double getThroughput() {
        return throughput;
    }

    @Override
    public String toString() {
        return "Algorithm: " + algorithmName +
                "\nMakespan: " + makespan +
                "\nAverage Waiting Time: " + averageWaitingTime +
                "\nPriority-Weighted Waiting Time: " + priorityWeightedWaitingTime +
                "\nThroughput: " + throughput + "\n";
    }
}