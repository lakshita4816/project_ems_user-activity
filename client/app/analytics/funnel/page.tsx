"use client";

import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { ChevronDown } from "lucide-react";
import { fetchFunnel } from "@/lib/api";

export default function FunnelPage() {
  const [funnelData, setFunnelData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadData() {
      try {
        const response = await fetchFunnel();
        if (response.success) {
          setFunnelData(response.data);
        }
      } catch (error) {
        console.error("Error loading funnel data:", error);
      } finally {
        setLoading(false);
      }
    }

    loadData();
  }, []);

  const funnelSteps = funnelData?.funnel || [
    { step: "Visitors", count: 0, dropOff: 0 },
    { step: "Registered Users", count: 0, dropOff: 0 },
    { step: "Added to Cart", count: 0, dropOff: 0 },
    { step: "Checkout Started", count: 0, dropOff: 0 },
    { step: "Payment Success", count: 0, dropOff: 0 },
  ];

  const colors = [
    "bg-blue-500",
    "bg-blue-600",
    "bg-blue-700",
    "bg-blue-800",
    "bg-blue-900",
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1440px] mx-auto">
        <Navigation />

        <div className="p-8 space-y-6">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>Conversion Funnel Analysis</CardTitle>
              <p className="text-sm text-gray-500 mt-2">
                Track user journey from initial visit to successful payment
              </p>
            </CardHeader>
            <CardContent>
              <div className="max-w-2xl mx-auto">
                <div className="space-y-3">
                  {funnelSteps.map((step: any, index: number) => {
                    const widthPercentage = 100 - index * 15;
                    return (
                      <div key={index} className="flex flex-col items-center">
                        <div
                          className={`${colors[index]} text-white rounded-lg py-6 px-8 transition-all hover:scale-105 cursor-pointer shadow-md`}
                          style={{ width: `${widthPercentage}%` }}
                        >
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm opacity-90">{step.step}</p>
                              <p className="text-2xl mt-1">
                                {loading ? "..." : step.count.toLocaleString()}
                              </p>
                            </div>
                            {step.dropOff > 0 && (
                              <div className="text-right">
                                <p className="text-xs opacity-75">Drop-off</p>
                                <p className="text-lg">-{step.dropOff}%</p>
                              </div>
                            )}
                          </div>
                        </div>

                        {index < funnelSteps.length - 1 && (
                          <ChevronDown className="w-6 h-6 text-gray-400 my-1" />
                        )}
                      </div>
                    );
                  })}
                </div>

                <div className="mt-8 p-6 bg-blue-50 rounded-lg border border-blue-200">
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <p className="text-sm text-gray-600">Overall Conversion</p>
                      <p className="text-2xl text-blue-600 mt-1">
                        {loading
                          ? "..."
                          : funnelData?.overall_conversion
                          ? `${funnelData.overall_conversion}%`
                          : "0%"}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Total Steps</p>
                      <p className="text-2xl text-blue-600 mt-1">{funnelSteps.length}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Period</p>
                      <p className="text-xs text-blue-600 mt-1">
                        {funnelData?.period
                          ? `${new Date(funnelData.period.start).toLocaleDateString()} - ${new Date(funnelData.period.end).toLocaleDateString()}`
                          : "N/A"}
                      </p>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-gray-500 mt-6 text-center">
                  Derived from user journey events
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

