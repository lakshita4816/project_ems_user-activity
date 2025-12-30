"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Navigation } from "@/components/Navigation";
import { Play, Map, MousePointerClick, Info, ExternalLink } from "lucide-react";

export default function UXInsightsPage() {
  const clarityDashboardUrl = "https://clarity.microsoft.com/"; // Replace with your Clarity dashboard URL

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1440px] mx-auto">
        <Navigation />

        <div className="p-8 space-y-6">
          <Card className="border-gray-200">
            <CardHeader>
              <CardTitle>UX Behavior Analytics</CardTitle>
              <p className="text-sm text-gray-500 mt-2">
                Access detailed user experience insights and session recordings
              </p>
            </CardHeader>
            <CardContent>
              {/* Large Action Buttons */}
              <div className="grid grid-cols-3 gap-6 mb-8">
                <a
                  href={clarityDashboardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl p-8 hover:from-blue-600 hover:to-blue-700 transition-all hover:shadow-xl block"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-white/20 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
                      <Play className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl mb-2">View Session Replays</h3>
                    <p className="text-sm opacity-90">
                      Watch recorded user sessions and interactions
                    </p>
                    <ExternalLink className="w-4 h-4 absolute top-4 right-4 opacity-60" />
                  </div>
                </a>

                <a
                  href={clarityDashboardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-xl p-8 hover:from-purple-600 hover:to-purple-700 transition-all hover:shadow-xl block"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-white/20 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
                      <Map className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl mb-2">View Heatmaps</h3>
                    <p className="text-sm opacity-90">
                      Visualize where users click, scroll, and hover
                    </p>
                    <ExternalLink className="w-4 h-4 absolute top-4 right-4 opacity-60" />
                  </div>
                </a>

                <a
                  href={clarityDashboardUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative bg-gradient-to-br from-orange-500 to-orange-600 text-white rounded-xl p-8 hover:from-orange-600 hover:to-orange-700 transition-all hover:shadow-xl block"
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="bg-white/20 p-4 rounded-full mb-4 group-hover:scale-110 transition-transform">
                      <MousePointerClick className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl mb-2">View Click Rage Reports</h3>
                    <p className="text-sm opacity-90">
                      Identify frustration points and UI issues
                    </p>
                    <ExternalLink className="w-4 h-4 absolute top-4 right-4 opacity-60" />
                  </div>
                </a>
              </div>

              {/* Information Section */}
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="bg-blue-500 text-white p-2 rounded-lg">
                      <Info className="w-5 h-5" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm mb-1 font-semibold">External UX Analytics Platform</h4>
                      <p className="text-sm text-gray-700">
                        Detailed UX behavior is handled externally via{" "}
                        <span className="font-medium text-blue-600">Microsoft Clarity</span>
                      </p>
                    </div>
                    <div>
                      <h4 className="text-sm mb-1 font-semibold">Privacy & Data Storage</h4>
                      <p className="text-sm text-gray-700">
                        Raw session replays are not stored in the database. All recordings are
                        processed and stored securely by Microsoft Clarity in compliance with GDPR
                        and privacy regulations.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Additional UX Metrics */}
          <div className="grid grid-cols-3 gap-4">
            <Card className="border-gray-200">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">Avg. Session Duration</p>
                  <p className="text-3xl text-blue-600">4m 32s</p>
                  <p className="text-xs text-gray-500 mt-1">+12% vs last week</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">Bounce Rate</p>
                  <p className="text-3xl text-orange-600">28.4%</p>
                  <p className="text-xs text-gray-500 mt-1">-5% vs last week</p>
                </div>
              </CardContent>
            </Card>

            <Card className="border-gray-200">
              <CardContent className="pt-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600 mb-2">Pages per Session</p>
                  <p className="text-3xl text-purple-600">3.8</p>
                  <p className="text-xs text-gray-500 mt-1">+8% vs last week</p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}

