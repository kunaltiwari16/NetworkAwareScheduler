package com.cloud.project;

import java.util.List;

public class HLGOScheduler {

    public static SimulationResult schedule(List<TaskData> tasks, List<VmData> vms) {

        double makespan = 0;
        double totalWaitingTime = 0;
        double totalPriorityWeightedWaitingTime = 0;
        double totalPriority = 0;

        for (TaskData task : tasks) {

            VmData bestVm = null;
            double bestFitness = Double.MAX_VALUE;

            for (VmData vm : vms) {

                double executionTime = (double) task.getLength() / vm.getMips();
                double fitness = executionTime + vm.getCurrentLoad();

                if (fitness < bestFitness) {
                    bestFitness = fitness;
                    bestVm = vm;
                }
            }

            double execTime = (double) task.getLength() / bestVm.getMips();
            double startTime = bestVm.getCurrentLoad();

            totalWaitingTime += startTime;
            totalPriorityWeightedWaitingTime += task.getPriority() * startTime;
            totalPriority += task.getPriority();

            bestVm.addLoad(execTime);

            makespan = Math.max(makespan, bestVm.getCurrentLoad());
        }

        double avgWaiting = totalWaitingTime / tasks.size();
        double priorityWeightedWaiting = totalPriorityWeightedWaitingTime / totalPriority;
        double throughput = tasks.size() / makespan;

        return new SimulationResult(
                "HLGO",
                makespan,
                avgWaiting,
                priorityWeightedWaiting,
                throughput
        );
    }
}