import Sidebar from "./Sidebar";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white flex">
      <Sidebar />

      <main className="flex-1 p-8 overflow-x-hidden">
        {children}
      </main>
    </div>
  );
}

export default MainLayout;