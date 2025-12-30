"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Users, UserCheck, Activity, DollarSign, ShoppingCart } from "lucide-react";
import { fetchAnalyticsOverview, fetchRevenueTrend } from "@/lib/api";

const kpiData = [
  {
    title: "Visitors Today",
    value: "0",
    subtext: "Unique page views",
    icon: Users,
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    key: "visitors_today",
  },
  {
    title: "Logged-in Users Today",
    value: "0",
    subtext: "Active sessions",
    icon: UserCheck,
    color: "text-green-600",
    bgColor: "bg-green-50",
    key: "logged_in_users_today",
  },
  {
    title: "Active Users Now",
    value: "0",
    subtext: "Currently online",
    icon: Activity,
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    key: "active_users_now",
  },
  {
    title: "Revenue Today",
    value: "$0",
    subtext: "Total sales",
    icon: DollarSign,
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    key: "revenue_today",
  },
  {
    title: "Orders Today",
    value: "0",
    subtext: "Completed orders",
    icon: ShoppingCart,
    color: "text-pink-600",
    bgColor: "bg-pink-50",
    key: "orders_today",
  },
];

export default function AnalyticsPage() {
  const [overview, setOverview] = useState<any>(null);
  const [revenueTrend, setRevenueTrend] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const [overviewRes, revenueRes] = await Promise.all([
          fetchAnalyticsOverview(),
          fetchRevenueTrend(5),
        ]);

        if (overviewRes.success) {
          setOverview(overviewRes.data);
        }

        if (revenueRes.success) {
          setRevenueTrend(revenueRes.data);
        }
      } catch (error) {
        console.error("Error loading analytics:", error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const formatValue = (key: string, value: number) => {
    if (key === "revenue_today") {
      return `$${value.toLocaleString()}`;
    }
    return value.toLocaleString();
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1440px] mx-auto">
        <Navigation />

        <div className="p-8 space-y-6">
          {/* KPI Cards Row */}
          <div className="grid grid-cols-5 gap-4">
            {kpiData.map((kpi, index) => {
              const Icon = kpi.icon;
              const value = overview
                ? formatValue(kpi.key, overview[kpi.key] || 0)
                : loading
                ? "..."
                : "0";

              return (
                <Card key={index} className="border-gray-200">
                  <CardContent className="pt-6">
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-gray-600 mb-1">{kpi.title}</p>
                        <p className="text-3xl mb-1">{value}</p>
                        <p className="text-xs text-gray-500">{kpi.subtext}</p>
                      </div>
                      <div className={`${kpi.bgColor} p-3 rounded-lg`}>
                        <Icon className={`w-5 h-5 ${kpi.color}`} />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Revenue Trend Chart */}
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>Revenue Trend (Last 5 Months)</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={350}>
                <LineChart data={revenueTrend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                  <XAxis dataKey="month" stroke="#6b7280" />
                  <YAxis stroke="#6b7280" />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "white",
                      border: "1px solid #e5e7eb",
                      borderRadius: "8px",
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="revenue"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    dot={{ fill: "#3b82f6", r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
              <p className="text-xs text-gray-500 mt-4">
                Metrics are aggregated from backend analytics tables
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

