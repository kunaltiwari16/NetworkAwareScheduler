package com.cloud.project;

public class VmData {
    private final int id;
    private final double mips;
    private final double networkLatency;
    private double currentLoad;

    public VmData(int id, double mips, double networkLatency) {
        this.id = id;
        this.mips = mips;
        this.networkLatency = networkLatency;
        this.currentLoad = 0.0;
    }

    public int getId() {
        return id;
    }

    public double getMips() {
        return mips;
    }

    public double getNetworkLatency() {
        return networkLatency;
    }

    public double getCurrentLoad() {
        return currentLoad;
    }

    public void addLoad(double load) {
        this.currentLoad += load;
    }

    public void resetLoad() {
        this.currentLoad = 0.0;
    }
}