
import { useEffect, useState } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Legend,
} from "recharts";

import {
  BookOpen,
  CheckCircle,
  TrendingUp,
  Target,
} from "lucide-react";

import axiosInstance from "../api/axiosInstance";
import MainLayout from "../components/MainLayout";
import { DashboardSkeleton } from "../components/Skeleton";

const COLORS = ["#22c55e", "#f97316", "#ef4444"];

function Dashboard() {
  const [stats, setStats] = useState({
    totalQuestions: 0,
    easyQuestions: 0,
    mediumQuestions: 0,
    hardQuestions: 0,
  });

  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchDashboardData();
  }, []);

  async function fetchDashboardData() {
    try {
      setError("");

      const [statsResponse, questionsResponse] = await Promise.all([
        axiosInstance.get("/dashboard/stats"),
        axiosInstance.get("/questions"),
      ]);

      setStats(statsResponse.data);
      setQuestions(questionsResponse.data);
    } catch (error) {
      console.error("Dashboard error:", error.response?.data || error);

      setError(
        error.response?.data?.message ||
        "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  }

  // Difficulty chart data
  const difficultyData = [
    {
      name: "Easy",
      value: stats.easyQuestions,
    },
    {
      name: "Medium",
      value: stats.mediumQuestions,
    },
    {
      name: "Hard",
      value: stats.hardQuestions,
    },
  ];

  // Topic-wise question count
  const topicCounts = {};

  questions.forEach((question) => {
    const topic = question.topic || "Other";
    topicCounts[topic] = (topicCounts[topic] || 0) + 1;
  });

  const topicData = Object.entries(topicCounts)
    .map(([topic, count]) => ({
      topic,
      count,
    }))
    .sort((a, b) => b.count - a.count);

  const statCards = [
    {
      title: "Total Solved",
      value: stats.totalQuestions,
      icon: BookOpen,
      color: "text-purple-400",
      bg: "bg-purple-500/10",
    },
    {
      title: "Easy",
      value: stats.easyQuestions,
      icon: CheckCircle,
      color: "text-green-400",
      bg: "bg-green-500/10",
    },
    {
      title: "Medium",
      value: stats.mediumQuestions,
      icon: TrendingUp,
      color: "text-orange-400",
      bg: "bg-orange-500/10",
    },
    {
      title: "Hard",
      value: stats.hardQuestions,
      icon: Target,
      color: "text-red-400",
      bg: "bg-red-500/10",
    },
  ];

  return (
    <MainLayout>
      <div className="p-6 md:p-8 text-white">

        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">
            Dashboard
          </h1>

          <p className="text-zinc-400 mt-2">
            Track your coding progress and performance.
          </p>
        </div>

        {error && (
          <p className="text-red-400 mb-5">{error}</p>
        )}

        {loading ? (
          <DashboardSkeleton />
        ) : (
          <>
            {/* Statistics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 mb-8">

              {statCards.map((card) => {
                const Icon = card.icon;

                return (
                  <div
                    key={card.title}
                    className="bg-[#151515] border border-zinc-800 rounded-xl p-5"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-zinc-400 text-sm">
                        {card.title}
                      </p>

                      <div className={`p-3 rounded-lg ${card.bg}`}>
                        <Icon size={21} className={card.color} />
                      </div>
                    </div>

                    <h2 className="text-3xl font-bold mt-4">
                      {card.value}
                    </h2>
                  </div>
                );
              })}

            </div>

            {/* Graphs */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">

              {/* Difficulty Pie Chart */}
              <div className="bg-[#151515] border border-zinc-800 rounded-xl p-6">

                <h2 className="text-xl font-semibold mb-2">
                  Difficulty Distribution
                </h2>

                <p className="text-sm text-zinc-400 mb-4">
                  Breakdown of solved questions by difficulty.
                </p>

                {stats.totalQuestions === 0 ? (
                  <div className="h-[280px] flex items-center justify-center text-zinc-500">
                    No questions to display yet.
                  </div>
                ) : (
                  <ResponsiveContainer width="100%" height={280}>
                    <PieChart>
                      <Pie
                        data={difficultyData}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        outerRadius={95}
                        innerRadius={55}
                        paddingAngle={4}
                        label={({ name, percent }) =>
                          `${name} ${(percent * 100).toFixed(0)}%`
                        }
                      >
                        {difficultyData.map((entry, index) => (
                          <Cell
                            key={entry.name}
                            fill={COLORS[index]}
                          />
                        ))}
                      </Pie>

                      <Tooltip
                        contentStyle={{
                          backgroundColor: "#18181b",
                          border: "1px solid #3f3f46",
                          borderRadius: "10px",
                          color: "#fff",
                        }}
                      />

                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                )}

              </div>

              {/* Difficulty Bar Chart */}
              <div className="bg-[#151515] border border-zinc-800 rounded-xl p-6">

                <h2 className="text-xl font-semibold mb-2">
                  Difficulty Comparison
                </h2>

                <p className="text-sm text-zinc-400 mb-4">
                  Number of questions solved at each level.
                </p>

                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={difficultyData}>
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#27272a"
                    />

                    <XAxis
                      dataKey="name"
                      stroke="#a1a1aa"
                    />

                    <YAxis
                      stroke="#a1a1aa"
                      allowDecimals={false}
                    />

                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#18181b",
                        border: "1px solid #3f3f46",
                        borderRadius: "10px",
                        color: "#fff",
                      }}
                    />

                    <Bar
                      dataKey="value"
                      name="Questions Solved"
                      radius={[6, 6, 0, 0]}
                    >
                      {difficultyData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={COLORS[index]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>

              </div>

            </div>

            {/* Topic-wise Progress */}
            <div className="bg-[#151515] border border-zinc-800 rounded-xl p-6">

              <h2 className="text-xl font-semibold mb-2">
                Topic-wise Progress
              </h2>

              <p className="text-sm text-zinc-400 mb-6">
                Questions solved across different topics.
              </p>

              {topicData.length === 0 ? (
                <div className="h-[250px] flex items-center justify-center text-zinc-500">
                  Add questions to see your topic-wise progress.
                </div>
              ) : (
                <ResponsiveContainer
                  width="100%"
                  height={Math.max(280, topicData.length * 55)}
                >
                  <BarChart
                    data={topicData}
                    layout="vertical"
                    margin={{
                      left: 20,
                      right: 25,
                    }}
                  >
                    <CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#27272a"
                    />

                    <XAxis
                      type="number"
                      stroke="#a1a1aa"
                      allowDecimals={false}
                    />

                    <YAxis
                      type="category"
                      dataKey="topic"
                      stroke="#a1a1aa"
                      width={110}
                    />

                    <Tooltip
                      contentStyle={{
                        backgroundColor: "#18181b",
                        border: "1px solid #3f3f46",
                        borderRadius: "10px",
                        color: "#fff",
                      }}
                    />

                    <Bar
                      dataKey="count"
                      name="Questions Solved"
                      fill="#a855f7"
                      radius={[0, 6, 6, 0]}
                    />

                  </BarChart>
                </ResponsiveContainer>
              )}

            </div>

          </>
        )}

      </div>
    </MainLayout>
  );
}

export default Dashboard;
