import type { PostType } from "../pages/PostManager";

interface Props {
  posts: PostType[];
  onDelete(id: number): void;
  onBlock(id: number): void;
  onEdit(post: PostType): void;
}

function PostTable({ posts, onDelete, onBlock, onEdit }: Props) {
  return (
    <div className="mt-4">
      <table className="w-full border-collapse">
        <thead>
          <tr className="bg-gray-100">
            <th className="border px-3 py-2">STT</th>
            <th className="border px-3 py-2">Tiêu đề</th>
            <th className="border px-3 py-2">Hình ảnh</th>
            <th className="border px-3 py-2">Ngày viết</th>
            <th className="border px-3 py-2">Trạng thái</th>
            <th className="border px-3 py-2">Chức năng</th>
          </tr>
        </thead>
        <tbody>
          {posts.map((p, index) => (
            <tr key={p.id} className="text-center">
              <td className="border px-3 py-2">{index + 1}</td>
              <td className="border px-3 py-2">{p.title}</td>
              <td className="border px-3 py-2">
                <img src={p.image} alt="" className="w-10 h-10 mx-auto rounded-full object-cover" />
              </td>
              <td className="border px-3 py-2">{p.date}</td>
              <td className="border px-3 py-2">
                <span
                  className={`px-2 py-1 rounded ${
                    p.status ? "bg-green-100 text-green-600" : "bg-gray-200 text-gray-600"
                  }`}
                >
                  {p.status ? "Đã xuất bản" : "Ngừng xuất bản"}
                </span>
              </td>
              <td className="border px-3 py-2 space-x-2">
                <button
                  onClick={() => onBlock(p.id)}
                  className="bg-yellow-400 text-white px-2 py-1 rounded"
                >
                  Chặn
                </button>
                <button
                  onClick={() => onEdit(p)}
                  className="bg-orange-400 text-white px-2 py-1 rounded"
                >
                  Sửa
                </button>
                <button
                  onClick={() => onDelete(p.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Xóa
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default PostTable;
