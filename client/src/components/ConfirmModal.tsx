interface ConfirmModalProps {
  title: string;
  message: string;
  onCancel: () => void;
  onConfirm?: () => void;
  hideConfirm?: boolean;
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  title,
  message,
  onCancel,
  onConfirm,
  hideConfirm,
}) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 w-[400px]">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold">{title}</h2>
          <button onClick={onCancel} className="text-2xl leading-none">&times;</button>
        </div>

        <div className="flex items-start gap-3 mb-6">
          <p>{message}</p>
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={onCancel}
            className="px-4 py-2 border rounded"
          >
            Hủy
          </button>
          {!hideConfirm && (
            <button
              onClick={onConfirm}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Xác nhận
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;
