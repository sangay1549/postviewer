import { PostsViewer } from "./post-viewer";

export default function App() {
  return (
    <div className="bg-slate-100 min-h-screen">
      <nav className="p-4 bg-white border-b shadow-sm">
        <h1 className="text-xl font-black text-blue-600">POST_READER_PRO</h1>
      </nav>
      <PostsViewer />
    </div>
  );
}
