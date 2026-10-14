// API erişilemediğinde kullanılan fallback verisi
export async function getStats() {
  return {
    books:    12,
    newBooks: 3,
    users:    5,
    newUsers: 0,
    tx:       506,
    newTx:    208,
    volume:   9328373.66,
    income:   5529126.16,
    expense:  3799247.5,
    subs:     16,
    newSubs:  1,
    goals:    1,
    newGoals: 0,
    recurring:   75,
    goalSavings: 3000,
    avgGoalSavings: 3000,
  };
}
