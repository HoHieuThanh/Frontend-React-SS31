import React, { useState, useEffect } from "react";
import MarkdownEditor from "./MarkdownEditor";
import type { PostType } from "../pages/PostManager";

interface Props {
  mode: "add" | "edit";
  post?: PostType | null;
  onClose: () => void;
  onSubmit: (data: { id?: number; title: string; image: string; content: string }) => void;
}

const AddPostModal: React.FC<Props> = ({ mode, post, onClose, onSubmit }) => {
  const [title, setTitle] = useState("");
  const [image, setImage] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    if (post && mode === "edit") {
      setTitle(post.title);
      setImage(post.image);
      setContent(post.content || "");
    }
  }, [post, mode]);

  const handleSubmit = () => {
    if (!title || !image || !content) {
      setError("Tên bài viết, hình ảnh và nội dung không được để trống");
      return;
    }
    onSubmit({ id: post?.id, title, image, content });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-[600px]">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">
            {mode === "add" ? "Thêm mới bài viết" : "Cập nhật bài viết"}
          </h2>
          <button onClick={onClose} className="text-2xl">&times;</button>
        </div>

        {error && (
          <div className="bg-yellow-100 text-yellow-700 p-2 rounded mb-3">{error}</div>
        )}

        <div className="space-y-3">
          <div>
            <label className="block mb-1">Tên bài viết</label>
            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border rounded w-full px-3 py-2"
            />
          </div>
          <div>
            <label className="block mb-1">Hình ảnh</label>
            <input
              value={image}
              onChange={(e) => setImage(e.target.value)}
              className="border rounded w-full px-3 py-2"
            />
          </div>
          <div>
            <label className="block mb-1">Nội dung</label>
            <MarkdownEditor value={content} onChange={(val) => setContent(val || "")} />
          </div>
        </div>

        <div className="flex justify-end mt-4 gap-2">
          <button onClick={onClose} className="px-3 py-2 border rounded">
            Hủy
          </button>
          <button onClick={handleSubmit} className="px-3 py-2 bg-blue-600 text-white rounded">
            {mode === "add" ? "Xuất bản" : "Cập nhật"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddPostModal;
