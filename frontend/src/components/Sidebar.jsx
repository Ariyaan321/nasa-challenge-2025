import { useState } from "react";
import Papa from "papaparse";

export default function Sidebar({ onPaperSelect }) {
    const [searchTerm, setSearchTerm] = useState("");
    const [papers, setPapers] = useState([]);
    const [loading, setLoading] = useState(false);
    const sheetUrl =
        "https://docs.google.com/spreadsheets/d/1h7f1GulZqQRc_0suXIkFBwIN3rb9HqPuNFf_gkbxKAY/export?format=csv&gid=2082319697";

    const handleSearch = async () => {
        if (!searchTerm.trim()) return;
        setLoading(true);
        try {
            const res = await fetch(sheetUrl);
            const csvText = await res.text();

            // Convert CSV → JSON
            const parsed = Papa.parse(csvText, { header: true });
            const data = parsed.data;

            // Filter by keyword
            const filtered = data.filter((row) =>
                row.Title?.toLowerCase().includes(searchTerm.toLowerCase())
            );

            setPapers(filtered);
        } catch (err) {
            console.error("Error fetching or parsing CSV:", err);
        }
        setLoading(false);
    };

    const handleKeyPress = (e) => {
        if (e.key === "Enter") handleSearch();
    };

    const handleClick = async (link) => {
        if (onPaperSelect) {
            onPaperSelect(link); // Send clicked link to parent (App.jsx)
        }
    };

    return (
        <div className="sidebar-search p-4 border-r border-gray-200">
            <h2 className="sidebar-title text-lg font-semibold mb-3">
                Search Documents
            </h2>

            <div className="flex gap-2 mb-3">
                <input
                    type="text"
                    placeholder="Search..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    onKeyDown={handleKeyPress}
                    className="sidebar-input flex-1 border rounded px-2 py-1"
                />
                <button
                    onClick={handleSearch}
                    className="bg-blue-600 text-white px-3 py-2 h-full rounded hover:cursor-pointer"
                >
                    Search
                </button>
            </div>

            <div className="sidebar-doclist text-sm space-y-3 max-h-80 overflow-y-auto">
                {loading && <p>Loading...</p>}
                {!loading && papers.length === 0 && <p>No results yet.</p>}
                {!loading &&
                    papers.map((paper, i) => (
                        <div
                            key={i}
                            onClick={() => handleClick(paper.Link)}
                            className="p-3 border border-gray-200 rounded-xl shadow-sm hover:shadow-md hover:bg-gray-50 cursor-pointer transition-all duration-200"
                        >
                            <b className="text-gray-800">{paper.Title}</b>
                        </div>
                    ))}
            </div>
        </div>
    );
}
