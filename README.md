# Network-Aware Priority-Based Task Scheduling Optimization in Cloud Computing
## 📖 Overview
This repository contains the implementation of my MCA Major Project titled “Network-Aware Priority-Based Task Scheduling Optimization in Cloud Computing.”

The project proposes a NetworkAwareScheduler that improves cloud task scheduling by considering task priority, execution time, and network latency during Virtual Machine (VM) allocation. The proposed scheduler is evaluated against the HLGO Scheduler using multiple performance metrics under different network scenarios.

An additional React-based interactive dashboard has also been developed to visualize the simulation results generated from CSV files.


## 📂 Repository Structure

```text
NetworkAwareScheduler/
│
├── network-aware-scheduler/
│   ├── src/
│   ├── pom.xml
│   └── results.csv
│
├── scheduler-frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```


## 🚀 Features

* Network-Aware Priority-Based Task Scheduling
* HLGO Scheduler implementation
* Proposed NetworkAwareScheduler
* Priority-based task allocation
* Network latency-aware scheduling
* Virtual Machine (VM) simulation
* CSV result generation
* Interactive React Dashboard
* Scenario-wise performance comparison
* Automatic winner identification
* Light/Dark mode support


## 📊 Performance Metrics

The scheduling algorithms are evaluated using the following metrics:

* Makespan
* Average Waiting Time
* Priority Weighted Waiting Time
* Throughput


## 🌐 Network Scenarios

The simulation supports three different network conditions:

* Low Latency
* High Latency
* Mixed Latency


## 🛠️ Technologies Used

Backend

* Java (JDK 17)
* Maven

Frontend

* React
* Vite
* shadcn/ui
* Recharts
* Tailwind CSS


## ⚙️ Scheduling Methodology

1. Generate tasks with different priorities and network latency.
2. Create Virtual Machines (VMs) with different processing capacities.
3. Execute scheduling using:
    * HLGO Scheduler
    * Proposed NetworkAwareScheduler
4. Allocate tasks using the proposed cost function.
5. Calculate scheduling metrics.
6. Export results to CSV.
7. Visualize results using the React Dashboard.


## 📈 Proposed Cost Function

The proposed scheduler selects the most suitable Virtual Machine using the following weighted cost function:

Cost =
0.60 × Completion Time
+ 0.25 × Network Latency
− 0.15 × Task Priority

The Virtual Machine with the lowest cost is selected for task allocation.


## ▶️ How to Run

Backend

cd network-aware-scheduler
mvn clean install
mvn exec:java

The simulation generates scheduling results in results.csv.


Frontend

cd scheduler-frontend
npm install
npm run dev

Open your browser and visit:

http://localhost:5173


## 📌 Note

The React Dashboard is an additional visualization tool developed after the completion of the core scheduling project.

It is not part of the original scheduling algorithm implementation or project report. The dashboard was created to simplify the analysis and interpretation of CSV simulation results through an interactive user interface.


## 👨‍💻 Author

Kunal Tiwari

Master of Computer Applications (MCA)

RV College of Engineering, Bengaluru

⸻

📄 License

This project has been developed for academic and educational purposes as part of the MCA Major Project at RV College of Engineering.
