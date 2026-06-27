export async function loadResults() {
    const response = await fetch("/results.csv");

    const text = await response.text();

    const rows = text.trim().split("\n");

    const headers = rows[0].split(",");

    return rows.slice(1).map(row => {

        const values = row.split(",");

        const obj = {};

        headers.forEach((header,index)=>{

            obj[header.trim()] = values[index].trim();

        });

        return {
            scenario: obj["Scenario"],
            algorithm: obj["Algorithm"],
            makespan: Number(obj["Makespan"]),
            averageWaitingTime: Number(obj["AverageWaitingTime"]),
            priorityWaiting: Number(obj["PriorityWeightedWaitingTime"]),
            throughput: Number(obj["Throughput"])
        };

    });

}