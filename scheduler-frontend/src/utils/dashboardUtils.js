export function getScenarios(results) {
    return [...new Set(results.map(r => r.scenario))];
}

export function getScenarioData(results, scenario) {
    return results.filter(r => r.scenario === scenario);
}

export function getWinner(data) {

    if (data.length < 2) return null;

    const first = data[0];
    const second = data[1];

    let score1 = 0;
    let score2 = 0;

    if (first.makespan < second.makespan) score1++;
    else score2++;

    if (first.averageWaitingTime < second.averageWaitingTime) score1++;
    else score2++;

    if (first.priorityWaiting < second.priorityWaiting) score1++;
    else score2++;

    if (first.throughput > second.throughput) score1++;
    else score2++;

    return score1 > score2 ? first : second;
}