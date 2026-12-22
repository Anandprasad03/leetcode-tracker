import { useEffect, useState } from "react";
import { Code2, CheckCircle2, Target } from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import MainLayout from "../components/MainLayout";

function Dashboard() {
    const [error, setError] = useState("");
    const [stats, setStats] = useState({
        totalQuestions: 0,
        easyQuestions: 0,
        mediumQuestions: 0,
        hardQuestions: 0
    });

    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchStats() {
            try {
                setError("");

                const response = await axiosInstance.get("/dashboard/stats");

                console.log("Dashboard response:", response.data);

                setStats(response.data);
            } catch (error) {
                console.error("Dashboard error:", error.response?.data || error);

                setError(
                    error.response?.data?.message ||
                    "Unable to load dashboard statistics."
                );
            } finally {
                setLoading(false);
            }
        }

        fetchStats();
    }, []);

    const cards = [
        {
            title: "Total Solved",
            value: stats.totalQuestions,
            icon: Code2,
        },
        {
            title: "Easy",
            value: stats.easyQuestions,
            icon: CheckCircle2,
        },
        {
            title: "Medium",
            value: stats.mediumQuestions,
            icon: Target,
        },
        {
            title: "Hard",
            value: stats.hardQuestions,
            icon: Target,
        },
    ];

    return (
        <MainLayout>
            <div className="mb-10">
                <p className="text-sm text-purple-400 mb-2">
                    OVERVIEW
                </p>

                <h1 className="text-3xl font-bold">
                    Dashboard
                </h1>

                <p className="text-zinc-400 mt-2">
                    Track your coding progress and keep improving.
                </p>
            </div>

            {loading ? (
                <p className="text-zinc-400">Loading statistics...</p>
            ) : error ? (
                <p className="text-red-400 mt-4">{error}</p>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
                    {cards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <div
                                key={card.title}
                                className="bg-[#111111] border border-zinc-800 rounded-xl p-6"
                            >
                                <div className="flex justify-between items-center">
                                    <p className="text-zinc-400 text-sm">
                                        {card.title}
                                    </p>

                                    <Icon className="text-purple-400" size={21} />
                                </div>

                                <h2 className="text-3xl font-bold mt-5">
                                    {card.value}
                                </h2>
                            </div>
                        );
                    })}
                </div>
            )}
        </MainLayout>
    );
}

export default Dashboard;