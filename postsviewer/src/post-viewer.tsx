import { useEffect, useState } from "react";

type Post = Readonly<{ id: number; title: string; body: string }>;
type Comment = Readonly<{ id: number; postId: number; name: string; email: string; body: string }>;

export function PostsViewer() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [comments, setComments] = useState<Comment[]>([]);
  const [searchQuery, setSearchQuery] = useState(""); // New search state

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then((r) => r.json())
      .then((data) => setPosts(data));
  }, []);

  useEffect(() => {
    if (!selectedPost) return;
    fetch(`https://jsonplaceholder.typicode.com/posts/${selectedPost.id}/comments`)
      .then((r) => r.json())
      .then(setComments);
  }, [selectedPost?.id]);

  // DERIVED STATE: Filter posts based on search query
  const filteredPosts = posts.filter((p) =>
    p.title.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="flex gap-6 p-6 h-[calc(100vh-80px)] bg-slate-50 font-sans">
      {/* Sidebar List */}
      <div className="w-1/3 flex flex-col gap-4">
        {/* Search Input Area */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search posts..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full p-3 pl-10 rounded-xl border border-slate-200 bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
          />
          <span className="absolute left-3 top-3.5 opacity-40">🔍</span>
          {searchQuery && (
             <button 
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-3 text-slate-400 hover:text-slate-600"
             >
               ✕
             </button>
          )}
        </div>

        <ul className="flex-1 overflow-y-auto bg-white rounded-2xl border border-slate-200 shadow-sm transition-all">
          {filteredPosts.length > 0 ? (
            filteredPosts.map((p) => (
              <li
                key={p.id}
                onClick={() => setSelectedPost(p)}
                className={`p-4 cursor-pointer border-b border-slate-50 last:border-0 transition-all
                  ${selectedPost?.id === p.id 
                    ? "bg-blue-600 text-white shadow-md scale-[1.02] z-10" 
                    : "hover:bg-blue-50 text-slate-700"}`}
              >
                <span className="text-sm font-semibold truncate block capitalize">
                  {p.title}
                </span>
              </li>
            ))
          ) : (
            <li className="p-8 text-center text-slate-400 text-sm">No posts found</li>
          )}
        </ul>
      </div>

      {/* Details Pane */}
      <div className="w-2/3 bg-white rounded-2xl border border-slate-200 shadow-sm p-8 overflow-y-auto">
        {!selectedPost ? (
          <div className="flex flex-col items-center justify-center h-full text-slate-400">
            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mb-4 text-2xl">
              📬
            </div>
            <p className="italic text-center">
              {searchQuery ? "Matches found, select one to view" : "Select a post to read the discussion"}
            </p>
          </div>
        ) : (
          <div className="animate-in fade-in slide-in-from-right-4 duration-300">
            <h2 className="text-3xl font-black text-slate-900 mb-4 capitalize leading-tight">
              {selectedPost.title}
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-8">
              {selectedPost.body}
            </p>

            <div className="pt-8 border-t border-slate-100">
              <h3 className="font-bold text-slate-900 text-xl mb-6 flex items-center gap-2">
                Comments 
                <span className="text-sm font-normal text-slate-400 bg-slate-100 px-2 py-0.5 rounded-full">
                  {comments.length}
                </span>
              </h3>

              <div className="space-y-4">
                {comments.map((c) => (
                  <div 
                    key={c.id} 
                    className="p-5 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center text-xs font-bold text-blue-600 uppercase">
                        {c.email[0]}
                      </div>
                      <span className="text-sm font-bold text-slate-800 lowercase">
                        {c.email}
                      </span>
                    </div>
                    <p className="text-slate-600 text-sm italic pl-10 leading-relaxed">
                      "{c.body}"
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
