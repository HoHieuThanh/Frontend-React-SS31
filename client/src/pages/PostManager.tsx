import { useState, useEffect } from "react";
import axios from "axios";
import PostTable from "../components/PostTable";
import AddPostModal from "../components/AddPostModal";
import ConfirmModal from "../components/ConfirmModal";

const API_URL = "http://localhost:3000/posts";

export interface PostType {
  id: number;
  title: string;
  image: string;
  date: string;
  status: boolean;
  content?: string;
}

function PostManager() {
  const [posts, setPosts] = useState<PostType[]>([]);
  const [search, setSearch] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [editPost, setEditPost] = useState<PostType | null>(null);
  const [confirmType, setConfirmType] = useState<"delete" | "block" | null>(null);
  const [selectedPost, setSelectedPost] = useState<PostType | null>(null);
  const [warningMessage, setWarningMessage] = useState("");

  const axiosPost = async (keyword = ""): Promise<void> => {
    const url = keyword ? `${API_URL}?q=${keyword}` : API_URL;
    const response = await axios.get(url);
    setPosts(response.data);
  };

  useEffect(() => {
    axiosPost();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      axiosPost(search);
    }, 400);
    return () => clearTimeout(timer);
  }, [search]);

  const handleDelete = async (id: number) => {
    await axios.delete(`${API_URL}/${id}`);
    await axiosPost(search);
  };

  const handleBlock = async (id: number) => {
    const post = posts.find((p) => p.id === id);
    if (!post) return;
    await axios.patch(`${API_URL}/${id}`, { status: !post.status });
    await axiosPost(search);
  };

  const handleConfirm = async () => {
    if (!selectedPost || !confirmType) return;
    if (confirmType === "delete") await handleDelete(selectedPost.id);
    if (confirmType === "block") await handleBlock(selectedPost.id);
    setSelectedPost(null);
    setConfirmType(null);
  };

  return (
    <div className="p-6">
      <div className="flex justify-between mb-4">
        <input
          placeholder="Nhập từ khóa tìm kiếm"
          className="border rounded px-3 py-2 w-1/3"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button
          onClick={() => {
            setEditPost(null);
            setShowModal(true);
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Thêm mới bài viết
        </button>
      </div>

      {posts.length === 0 ? (
        <div className="border py-4 text-center text-gray-600">
          Không có kết quả tìm kiếm
        </div>
      ) : (
        <PostTable
          posts={posts}
          onDelete={(id) => {
            const p = posts.find((x) => x.id === id);
            if (!p) return;
            setSelectedPost(p);
            setConfirmType("delete");
          }}
          onBlock={(id) => {
            const p = posts.find((x) => x.id === id);
            if (!p) return;
            setSelectedPost(p);
            setConfirmType("block");
          }}
          onEdit={(p) => {
            setEditPost(p);
            setShowModal(true);
          }}
        />
      )}

      {showModal && (
        <AddPostModal
          mode={editPost ? "edit" : "add"}
          post={editPost}
          onClose={() => {
            setEditPost(null);
            setShowModal(false);
          }}
          onSubmit={async (data) => {
            if (!data.title || !data.image || !data.content) {
              setWarningMessage("Tên bài viết, hình ảnh và nội dung không được để trống");
              return;
            }
            if (
              !editPost &&
              posts.some(
                (p) => p.title.trim().toLowerCase() === data.title.trim().toLowerCase()
              )
            ) {
              setWarningMessage("Tên bài viết không được phép trùng");
              return;
            }

            if (editPost) {
              await axios.put(`${API_URL}/${editPost.id}`, {
                ...data,
                date: editPost.date,
                status: editPost.status,
              });
            } else {
              await axios.post(API_URL, {
                ...data,
                date: new Date().toLocaleDateString("vi-VN"),
                status: true,
              });
            }

            await axiosPost(search);
            setShowModal(false);
          }}
        />
      )}

      {confirmType && selectedPost && (
        <ConfirmModal
          title="Xác nhận"
          message={
            confirmType === "delete"
              ? `Bạn có chắc chắn muốn xóa bài viết "${selectedPost.title}" ?`
              : `Bạn có chắc chắn muốn ${
                  selectedPost.status ? "ngừng xuất bản" : "xuất bản lại"
                } bài viết "${selectedPost.title}" ?`
          }
          onCancel={() => {
            setConfirmType(null);
            setSelectedPost(null);
          }}
          onConfirm={handleConfirm}
        />
      )}

      {warningMessage && (
        <ConfirmModal
          title="Cảnh báo"
          message={warningMessage}
          onCancel={() => setWarningMessage("")}
          hideConfirm={true}
        />
      )}
    </div>
  );
}

export default PostManager;
