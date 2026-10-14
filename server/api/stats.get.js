import { getStats as getFallbackStats } from "~/lib/stats";

export default defineEventHandler(async (event) => {
  const { apiUrl } = useRuntimeConfig(event);

  try {
    const res = await $fetch(`${apiUrl}/Landing/stats`);

    if (!res.isSuccess || !res.data) throw new Error("API isSuccess false");

    const d = res.data;
    setResponseHeader(event, "Cache-Control", "s-maxage=60, stale-while-revalidate=120");
    return {
      books:    d.totalNotebooks,
      newBooks: d.newNotebooksThisMonth,
      users:    d.totalUsers,
      newUsers: d.newUsersThisMonth,
      tx:       d.totalTransactions,
      newTx:    d.newTransactionsLastMonth,
      volume:   d.totalVolume,
      income:   d.totalIncome,
      expense:  d.totalExpense,
      subs:     d.totalSubscriptions,
      newSubs:  d.newSubscriptionsThisMonth,
      goals:    d.totalGoals,
      newGoals: d.newGoalsThisMonth,
      recurring:   d.totalRecurringTransactions,
      goalSavings: d.totalGoalSavings,
      avgGoalSavings: d.averageGoalSavings,
    };
  } catch {
    const fallback = await getFallbackStats();
    setResponseHeader(event, "Cache-Control", "s-maxage=60, stale-while-revalidate=120");
    return fallback;
  }
});
