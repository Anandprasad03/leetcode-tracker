import { useEffect, useState } from "react";
import {
  Search,
  FileText,
  X,
  Pencil,
  ExternalLink,
  BookOpen,
} from "lucide-react";
import axiosInstance from "../api/axiosInstance";
import MainLayout from "../components/MainLayout";
import { NotesPageSkeleton } from "../components/Skeleton";

function Notes() {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState("all");

  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [editedNotes, setEditedNotes] = useState("");
  const [saving, setSaving] = useState(false);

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
        error.response?.data?.message || "Unable to load notes."
      );
    } finally {
      setLoading(false);
    }
  }

  const notesQuestions = questions.filter(
    (question) => question.notes?.trim()
  );

  const filteredNotes = notesQuestions.filter((question) => {
    const matchesDifficulty =
      selectedDifficulty === "all" ||
      question.difficulty?.toLowerCase() === selectedDifficulty;

    const matchesSearch =
      question.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      question.topic.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesDifficulty && matchesSearch;
  });

  function openNotes(question) {
    setSelectedQuestion(question);
    setEditedNotes(question.notes || "");
  }

  async function handleSaveNotes() {
    if (!selectedQuestion?.userQuestionId) {
      setError("Question ID missing. Please refresh the page.");
      return;
    }

    try {
      setSaving(true);
      setError("");

      await axiosInstance.put(
        `/questions/${selectedQuestion.userQuestionId}/notes`,
        { notes: editedNotes }
      );

      setQuestions((previous) =>
        previous.map((question) =>
          question.userQuestionId === selectedQuestion.userQuestionId
            ? { ...question, notes: editedNotes }
            : question
        )
      );

      setSelectedQuestion(null);
    } catch (error) {
      setError(
        error.response?.data?.message || "Unable to save notes."
      );
    } finally {
      setSaving(false);
    }
  }

  function getDifficultyColor(difficulty) {
    switch (difficulty?.toLowerCase()) {
      case "easy":
        return "text-green-400 bg-green-400/10";
      case "medium":
        return "text-orange-400 bg-orange-400/10";
      case "hard":
        return "text-red-400 bg-red-400/10";
      default:
        return "text-zinc-400 bg-zinc-400/10";
    }
  }

  return (
    <MainLayout>
      <div className="p-6 md:p-8 text-white">

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <BookOpen size={28} className="text-purple-400" />
            <h1 className="text-3xl font-bold">My Notes</h1>
          </div>

          <p className="text-zinc-400">
            Your personal LeetCode revision library.
          </p>
        </div>

        {error && (
          <p className="text-red-400 mb-5">{error}</p>
        )}

        {loading ? (
          <NotesPageSkeleton />
        ) : (
          <>
        {/* Statistics */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">

          <div className="bg-[#151515] border border-zinc-800 rounded-xl p-5">
            <p className="text-zinc-400 text-sm">Total Notes</p>
            <h2 className="text-3xl font-bold mt-2">
              {notesQuestions.length}
            </h2>
          </div>

          <div className="bg-[#151515] border border-zinc-800 rounded-xl p-5">
            <p className="text-zinc-400 text-sm">Easy Notes</p>
            <h2 className="text-3xl font-bold text-green-400 mt-2">
              {notesQuestions.filter(
                (q) => q.difficulty?.toLowerCase() === "easy"
              ).length}
            </h2>
          </div>

          <div className="bg-[#151515] border border-zinc-800 rounded-xl p-5">
            <p className="text-zinc-400 text-sm">Medium + Hard Notes</p>
            <h2 className="text-3xl font-bold text-purple-400 mt-2">
              {notesQuestions.filter(
                (q) =>
                  ["medium", "hard"].includes(
                    q.difficulty?.toLowerCase()
                  )
              ).length}
            </h2>
          </div>

        </div>

        {/* Search and Filters */}
        <div className="bg-[#151515] border border-zinc-800 rounded-xl p-5 mb-6">

          <div className="relative mb-5">
            <Search
              size={18}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500"
            />

            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search notes by title or topic..."
              className="w-full bg-zinc-900 border border-zinc-700 rounded-lg pl-10 pr-4 py-3 outline-none focus:border-purple-500"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {["all", "easy", "medium", "hard"].map((difficulty) => (
              <button
                key={difficulty}
                onClick={() => setSelectedDifficulty(difficulty)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition ${
                  selectedDifficulty === difficulty
                    ? "bg-purple-600 text-white"
                    : "bg-zinc-800 text-zinc-400 hover:bg-zinc-700 hover:text-white"
                }`}
              >
                {difficulty === "all" ? "All Notes" : difficulty}
              </button>
            ))}
          </div>

        </div>

        {/* Notes List */}
        {filteredNotes.length === 0 ? (
          <div className="bg-[#151515] border border-zinc-800 rounded-xl p-12 text-center">
            <FileText
              size={40}
              className="mx-auto text-zinc-600 mb-4"
            />

            <h2 className="text-xl font-semibold mb-2">
              No notes found
            </h2>

            <p className="text-zinc-400">
              {notesQuestions.length === 0
                ? "Open a question from My Questions and save your first note."
                : "Try changing your search or difficulty filter."}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">

            {filteredNotes.map((question) => (
              <div
                key={question.userQuestionId}
                className="bg-[#151515] border border-zinc-800 rounded-xl p-5 hover:border-purple-500/50 transition"
              >

                <div className="flex justify-between items-start gap-3 mb-4">

                  <div>
                    <h2 className="text-lg font-semibold mb-2">
                      {question.title}
                    </h2>

                    <div className="flex flex-wrap gap-2">
                      <span
                        className={`text-xs px-3 py-1 rounded-full font-medium ${getDifficultyColor(
                          question.difficulty
                        )}`}
                      >
                        {question.difficulty}
                      </span>

                      <span className="text-xs px-3 py-1 rounded-full bg-zinc-800 text-zinc-300">
                        {question.topic}
                      </span>
                    </div>
                  </div>

                  <FileText
                    size={20}
                    className="text-purple-400 shrink-0"
                  />

                </div>

                <p className="text-zinc-400 text-sm leading-relaxed whitespace-pre-wrap line-clamp-4">
                  {question.notes}
                </p>

                <div className="flex items-center justify-between mt-5 pt-4 border-t border-zinc-800">

                  <button
                    onClick={() => openNotes(question)}
                    className="flex items-center gap-2 text-purple-400 hover:text-purple-300 text-sm font-medium"
                  >
                    <Pencil size={16} />
                    Read / Edit
                  </button>

                  <a
                    href={question.leetcodeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm"
                  >
                    LeetCode
                    <ExternalLink size={15} />
                  </a>

                </div>

              </div>
            ))}

          </div>
        )}

          </>
        )}

        {/* View / Edit Notes Modal */}
        {selectedQuestion && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">

            <div className="w-full max-w-2xl rounded-xl border border-zinc-700 bg-[#151515] p-6">

              <div className="flex justify-between items-center mb-5">
                <div>
                  <h2 className="text-xl font-semibold">
                    {selectedQuestion.title}
                  </h2>
                  <p className="text-zinc-400 text-sm mt-1">
                    {selectedQuestion.topic}
                  </p>
                </div>

                <button
                  onClick={() => setSelectedQuestion(null)}
                  disabled={saving}
                  className="text-zinc-400 hover:text-white"
                >
                  <X size={22} />
                </button>
              </div>

              <textarea
                value={editedNotes}
                onChange={(e) => setEditedNotes(e.target.value)}
                rows={12}
                placeholder="Write your approach, observations and important points..."
                className="w-full rounded-lg border border-zinc-700 bg-zinc-900 p-4 text-white outline-none focus:border-purple-500 resize-y"
              />

              <div className="flex justify-end gap-3 mt-5">

                <button
                  onClick={() => setSelectedQuestion(null)}
                  disabled={saving}
                  className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700"
                >
                  Close
                </button>

                <button
                  onClick={handleSaveNotes}
                  disabled={saving}
                  className="px-5 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 disabled:opacity-50"
                >
                  {saving ? "Saving..." : "Save Changes"}
                </button>

              </div>

            </div>
          </div>
        )}

      </div>
    </MainLayout>
  );
}

export default Notes;