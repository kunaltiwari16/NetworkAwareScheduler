package com.cloud.project;

import java.util.ArrayList;
import java.util.List;
import java.util.Random;

public class ScenarioGenerator {

    public static List<TaskData> generateLowLatencyTasks(int count) {
        return generateTasks(count, 5, 15, 42 + count);
    }

    public static List<TaskData> generateHighLatencyTasks(int count) {
        return generateTasks(count, 20, 60, 84 + count);
    }

    public static List<TaskData> generateMixedLatencyTasks(int count) {
        return generateTasks(count, 5, 60, 126 + count);
    }

    private static List<TaskData> generateTasks(int count, int minLatency, int maxLatency, int seed) {
        List<TaskData> tasks = new ArrayList<>();
        Random random = new Random(seed);

        for (int i = 1; i <= count; i++) {
            long length = 2000 + random.nextInt(8000); // 2000 to 9999
            int priority = 1 + random.nextInt(5);      // 1 to 5
            double latency = minLatency + random.nextInt(maxLatency - minLatency + 1);

            tasks.add(new TaskData(i, length, priority, latency));
        }

        return tasks;
    }

    public static List<VmData> createLowLatencyVMs() {
        List<VmData> vms = new ArrayList<>();
        vms.add(new VmData(1, 1000, 5));
        vms.add(new VmData(2, 1500, 7));
        vms.add(new VmData(3, 2000, 10));
        return vms;
    }

    public static List<VmData> createHighLatencyVMs() {
        List<VmData> vms = new ArrayList<>();
        vms.add(new VmData(1, 1000, 30));
        vms.add(new VmData(2, 1500, 40));
        vms.add(new VmData(3, 2000, 50));
        return vms;
    }

    public static List<VmData> createMixedLatencyVMs() {
        List<VmData> vms = new ArrayList<>();
        vms.add(new VmData(1, 1000, 5));
        vms.add(new VmData(2, 1500, 25));
        vms.add(new VmData(3, 2000, 50));
        return vms;
    }

    public static List<VmData> cloneVMs(List<VmData> original) {
        List<VmData> copy = new ArrayList<>();

        for (VmData vm : original) {
            copy.add(new VmData(vm.getId(), vm.getMips(), vm.getNetworkLatency()));
        }

        return copy;
    }
}