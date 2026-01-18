import Navbar from "@/components/layout/Navbar";
import SuggestedUsers from "@/components/features/SuggestedUsers";

export default function MainLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="layout-grid">
            {/* 1. Sidebar (Desktop Only via CSS) */}
            <aside className="sidebar-area">
                <Navbar />
            </aside>

            {/* 2. Main Content */}
            <main className="main-area">
                {children}
            </main>

            {/* 3. Right Widgets Area */}
            <aside className="widgets-area">
                <SuggestedUsers />

                <div className="text-small" style={{ padding: '0 10px' }}>
                    © 2026 BuzzUp Inc.
                </div>
            </aside>

            {/* Mobile Bottom Nav (Visible only on mobile via CSS inside Navbar component) */}
            <div className="mobile-only-wrapper">
                <Navbar />
            </div>
        </div>
    );
}
