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
  };
}
