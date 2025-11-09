import { useEffect, useRef, useState,react } from "react";

const TagPopup = ({ tags, onAddTag, onRemoveTag, onClose }) => {
    const [newTag, setNewTag] = useState('');
    const inputRef = useRef(null);

    useEffect(() => {
        if (inputRef.current) {
            inputRef.current.focus();
        }
    }, []);

    const handleAddTag = () => {
        const trimmedTag = newTag.trim().toLowerCase().replace(/\s/g, '-').replace(/^#/, '');
        if (trimmedTag && !tags.includes(trimmedTag)) {
            onAddTag(trimmedTag);
            setNewTag('');
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleAddTag();
        }
    };

    return (
        // Uses Tailwind for positioning/animation/popup look (not covered by external CSS)
        <div className="absolute z-30 top-12 left-0 w-64 bg-[#222C4A] p-4 rounded-xl shadow-2xl border border-[#334155] animate-fadeInUp">
            <div className="flex flex-col space-y-3">
                {/* Tag Input */}
                <div className="relative">
                    <span className="absolute left-3 top-2 text-slate-400 font-bold">#</span>
                    <input
                        ref={inputRef}
                        type="text"
                        value={newTag}
                        onChange={(e) => setNewTag(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Add a new tag"
                        className="w-full pl-6 pr-2 py-2 bg-[#334155] text-white placeholder-slate-400 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none text-sm"
                    />
                </div>

                {/* Selected Tags Display */}
                <div className="min-h-[40px] max-h-32 overflow-y-auto space-y-1 p-1">
                    {tags.length > 0 ? (
                        tags.map((tag, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between bg-indigo-500/20 text-indigo-300 px-2 py-1 rounded-full text-xs font-medium cursor-default"
                            >
                                <span className="truncate">#{tag}</span>
                                <button
                                    type="button"
                                    onClick={() => onRemoveTag(tag)}
                                    className="ml-2 text-indigo-300 hover:text-white transition duration-150"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                                        <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                                    </svg>
                                </button>
                            </div>
                        ))
                    ) : (
                        <p className="text-center text-slate-500 text-xs py-2">No tags selected.</p>
                    )}
                </div>

                {/* Done Button */}
                <button
                    type="button"
                    onClick={onClose}
                    className="w-full mt-3 px-4 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition duration-150 shadow-md"
                >
                    Done
                </button>
            </div>
        </div>
    );
};

export default TagPopup;