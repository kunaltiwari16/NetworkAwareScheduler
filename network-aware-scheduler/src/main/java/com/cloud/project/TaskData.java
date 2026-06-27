package com.cloud.project;

public class TaskData {
    private final int id;
    private final long length;
    private final int priority;
    private final double networkLatency;

    public TaskData(int id, long length, int priority, double networkLatency) {
        this.id = id;
        this.length = length;
        this.priority = priority;
        this.networkLatency = networkLatency;
    }

    public int getId() {
        return id;
    }

    public long getLength() {
        return length;
    }

    public int getPriority() {
        return priority;
    }

    public double getNetworkLatency() {
        return networkLatency;
    }
}