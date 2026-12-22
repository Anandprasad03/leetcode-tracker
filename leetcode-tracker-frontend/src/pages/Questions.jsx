
import { useEffect, useState } from "react";
import { ExternalLink, Trash2, FileText, Plus, X } from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import MainLayout from "../components/MainLayout";

function Questions() {
    const [questions, setQuestions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [formData, setFormData] = useState({
        title: "",
        difficulty: "Easy",
        topic: "",
        leetcodeUrl: "",
        notes: "",
    });

    const [selectedQuestion, setSelectedQuestion] = useState(null);
    const [notes, setNotes] = useState("");
    const [savingNotes, setSavingNotes] = useState(false);

    useEffect(() => {
        fetchQuestions();
    }, []);

    async function fetchQuestions() {
        try {
            setError("");
            const response = await axiosInstance.get("/questions");
            setQuestions(response.data);
        } catch (error) {
            setError(
                error.response?.data?.message || "Unable to load questions."
            );
        } finally {
            setLoading(false);
        }
    }

    function handleChange(e) {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value,
        }));
    }

    async function handleAddQuestion(e) {
        e.preventDefault();
        setError("");

        try {
            await axiosInstance.post("/questions", formData);

            setFormData({
                title: "",
                difficulty: "Easy",
                topic: "",
                leetcodeUrl: "",
                notes: "",
            });

            await fetchQuestions();
        } catch (error) {
            setError(
                error.response?.data?.message || "Unable to add question."
            );
        }
    }

    async function handleDeleteQuestion(title) {
        const confirmed = window.confirm(
            `Are you sure you want to delete "${title}"?`
        );

        if (!confirmed) return;

        try {
            setError("");

            await axiosInstance.delete(
                `/questions/${encodeURIComponent(title)}`
            );

            setQuestions((previous) =>
                previous.filter((question) => question.title !== title)
            );
        } catch (error) {
            setError(
                error.response?.data?.message || "Unable to delete question."
            );
        }
    }

    function openNotes(question) {
        setSelectedQuestion(question);
        setNotes(question.notes || "");
    }

    async function handleSaveNotes() {
        if (!selectedQuestion?.userQuestionId) {
            setError("Question ID is missing. Please refresh the page.");
            return;
        }

        setSavingNotes(true);
        setError("");

        try {
            await axiosInstance.put(
                `/questions/${selectedQuestion.userQuestionId}/notes`,
                { notes }
            );

            setQuestions((previous) =>
                previous.map((question) =>
                    question.userQuestionId === selectedQuestion.userQuestionId
                        ? { ...question, notes }
                        : question
                )
            );

            setSelectedQuestion(null);
        } catch (error) {
            setError(
                error.response?.data?.message || "Unable to save notes."
            );
        } finally {
            setSavingNotes(false);
        }
    }

    return (
        <MainLayout>
            <div className="p-6 md:p-8 text-white">

                <div className="mb-8">
                    <h1 className="text-3xl font-bold">My Questions</h1>
                    <p className="text-zinc-400 mt-2">
                        Track your LeetCode progress and maintain personal notes.
                    </p>
                </div>

                {error && (
                    <p className="text-red-400 mb-5">{error}</p>
                )}

                {/* Add Question Form */}
                <div className="bg-[#151515] border border-zinc-800 rounded-xl p-6 mb-8">
                    <h2 className="text-xl font-semibold mb-5 flex items-center gap-2">
                        <Plus size={20} />
                        Add New Question
                    </h2>

                    <form onSubmit={handleAddQuestion}>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                            <input
                                type="text"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                placeholder="Question Title"
                                required
                                className="bg-zinc-900 border border-zinc-700 rounded-lg p-3 outline-none focus:border-purple-500"
                            />

                            <select
                                name="difficulty"
                                value={formData.difficulty}
                                onChange={handleChange}
                                className="bg-zinc-900 border border-zinc-700 rounded-lg p-3 outline-none focus:border-purple-500"
                            >
                                <option value="Easy">Easy</option>
                                <option value="Medium">Medium</option>
                                <option value="Hard">Hard</option>
                            </select>

                            <input
                                type="text"
                                name="topic"
                                value={formData.topic}
                                onChange={handleChange}
                                placeholder="Topic (Arrays, Trees, DP...)"
                                required
                                className="bg-zinc-900 border border-zinc-700 rounded-lg p-3 outline-none focus:border-purple-500"
                            />

                            <input
                                type="url"
                                name="leetcodeUrl"
                                value={formData.leetcodeUrl}
                                onChange={handleChange}
                                placeholder="LeetCode URL"
                                required
                                className="bg-zinc-900 border border-zinc-700 rounded-lg p-3 outline-none focus:border-purple-500"
                            />

                        </div>

                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                            placeholder="Initial notes (optional)"
                            rows={3}
                            className="w-full mt-4 bg-zinc-900 border border-zinc-700 rounded-lg p-3 outline-none focus:border-purple-500 resize-y"
                        />

                        <button
                            type="submit"
                            className="mt-4 flex items-center gap-2 px-5 py-3 bg-purple-600 hover:bg-purple-500 rounded-lg font-medium"
                        >
                            <Plus size={18} />
                            Add Question
                        </button>
                    </form>
                </div>

                {/* Questions Table */}
                <div className="bg-[#151515] border border-zinc-800 rounded-xl overflow-hidden">

                    <div className="p-6 border-b border-zinc-800">
                        <h2 className="text-xl font-semibold">
                            Solved Questions ({questions.length})
                        </h2>
                    </div>

                    {loading ? (
                        <p className="p-6 text-zinc-400">Loading questions...</p>
                    ) : questions.length === 0 ? (
                        <p className="p-6 text-zinc-400">
                            No questions added yet.
                        </p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-zinc-900 text-zinc-400 text-sm">
                                    <tr>
                                        <th className="p-4">Title</th>
                                        <th className="p-4">Difficulty</th>
                                        <th className="p-4">Topic</th>
                                        <th className="p-4">Actions</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {questions.map((question) => (
                                        <tr
                                            key={question.userQuestionId}
                                            className="border-t border-zinc-800 hover:bg-zinc-900/50"
                                        >
                                            <td className="p-4 font-medium">
                                                {question.title}
                                            </td>

                                            <td className="p-4">
                                                <span
                                                    className={`text-sm font-medium ${question.difficulty?.toLowerCase() === "easy"
                                                            ? "text-green-400"
                                                            : question.difficulty?.toLowerCase() === "medium"
                                                                ? "text-orange-400"
                                                                : "text-red-400"
                                                        }`}
                                                >
                                                    {question.difficulty}
                                                </span>
                                            </td>

                                            <td className="p-4 text-zinc-400">
                                                {question.topic}
                                            </td>

                                            <td className="p-4">
                                                <div className="flex items-center gap-2">

                                                    <a
                                                        href={question.leetcodeUrl}
                                                        target="_blank"
                                                        rel="noopener noreferrer"
                                                        title="Open LeetCode"
                                                        className="p-2 rounded-lg bg-zinc-800 hover:bg-zinc-700"
                                                    >
                                                        <ExternalLink size={17} />
                                                    </a>

                                                    <button
                                                        onClick={() => openNotes(question)}
                                                        title="View or edit notes"
                                                        className="flex items-center gap-1 px-3 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-sm"
                                                    >
                                                        <FileText size={16} />
                                                        Notes
                                                    </button>

                                                    <button
                                                        onClick={() =>
                                                            handleDeleteQuestion(question.title)
                                                        }
                                                        title="Delete question"
                                                        className="p-2 rounded-lg bg-red-600/20 text-red-400 hover:bg-red-600/30"
                                                    >
                                                        <Trash2 size={17} />
                                                    </button>

                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>

                {/* Personal Notes Modal */}
                {selectedQuestion && (
                    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

                        <div className="w-full max-w-lg rounded-xl border border-zinc-700 bg-[#151515] p-6">

                            <div className="flex justify-between items-center mb-5">
                                <h2 className="text-xl font-semibold">
                                    Personal Notes
                                </h2>

                                <button
                                    onClick={() => setSelectedQuestion(null)}
                                    className="text-zinc-400 hover:text-white"
                                    disabled={savingNotes}
                                >
                                    <X size={22} />
                                </button>
                            </div>

                            <p className="text-purple-400 mb-4">
                                {selectedQuestion.title}
                            </p>

                            <textarea
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                                placeholder="Write your approach, observations and important points..."
                                rows={8}
                                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 p-4 text-white outline-none focus:border-purple-500 resize-y"
                            />

                            <div className="flex justify-end gap-3 mt-5">

                                <button
                                    onClick={() => setSelectedQuestion(null)}
                                    disabled={savingNotes}
                                    className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700"
                                >
                                    Close
                                </button>

                                <button
                                    onClick={handleSaveNotes}
                                    disabled={savingNotes}
                                    className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-50"
                                >
                                    {savingNotes ? "Saving..." : "Save Notes"}
                                </button>

                            </div>
                        </div>
                    </div>
                )}

            </div>
        </MainLayout>
    );
}

export default Questions;
