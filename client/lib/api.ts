const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4001';

export async function fetchAnalyticsOverview() {
  const response = await fetch(`${API_BASE_URL}/api/analytics/overview`);
  if (!response.ok) {
    throw new Error('Failed to fetch overview');
  }
  return response.json();
}

export async function fetchRevenueTrend(months: number = 5) {
  const response = await fetch(`${API_BASE_URL}/api/analytics/revenue-trend?months=${months}`);
  if (!response.ok) {
    throw new Error('Failed to fetch revenue trend');
  }
  return response.json();
}

export async function fetchFunnel(startDate?: string, endDate?: string) {
  const params = new URLSearchParams();
  if (startDate) params.append('startDate', startDate);
  if (endDate) params.append('endDate', endDate);
  const response = await fetch(`${API_BASE_URL}/api/analytics/funnel?${params.toString()}`);
  if (!response.ok) {
    throw new Error('Failed to fetch funnel data');
  }
  return response.json();
}

export async function fetchUserAnalytics(startDate?: string, endDate?: string) {
  const params = new URLSearchParams();
  if (startDate) params.append('startDate', startDate);
  if (endDate) params.append('endDate', endDate);
  const response = await fetch(`${API_BASE_URL}/api/analytics/users?${params.toString()}`);
  if (!response.ok) {
    throw new Error('Failed to fetch user analytics');
  }
  return response.json();
}

