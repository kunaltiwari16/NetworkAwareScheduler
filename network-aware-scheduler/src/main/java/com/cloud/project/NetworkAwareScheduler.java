package com.cloud.project;

import java.util.List;

public class NetworkAwareScheduler {

    public static SimulationResult schedule(List<TaskData> tasks, List<VmData> vms) {

        tasks.sort((t1, t2) -> Integer.compare(t2.getPriority(), t1.getPriority()));

        double makespan = 0;
        double totalWaitingTime = 0;
        double totalPriorityWeightedWaitingTime = 0;
        double totalPriority = 0;

        for (TaskData task : tasks) {

            VmData bestVm = null;
            double bestCost = Double.MAX_VALUE;

            for (VmData vm : vms) {

                double executionTime = (double) task.getLength() / vm.getMips();
                double completionTime = vm.getCurrentLoad() + executionTime;
                double totalLatency = task.getNetworkLatency() + vm.getNetworkLatency();

                double cost =
                        (0.60 * completionTime) +
                                (0.25 * totalLatency) -
                                (0.15 * task.getPriority());

                if (cost < bestCost) {
                    bestCost = cost;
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
                "NetworkAwareScheduler",
                makespan,
                avgWaiting,
                priorityWeightedWaiting,
                throughput
        );
    }
}