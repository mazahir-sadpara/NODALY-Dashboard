import { createPortal } from "react-dom";

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      onClick={onClose}
    >
      {/* overlay */}
      <div className="absolute inset-0 bg-black/40" />

      {/* modal content */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative bg-white rounded-xl shadow-lg w-[500px] max-h-[80vh] overflow-hidden"
      >
        {children}
      </div>
    </div>,
    document.body
  );
};

export default Modal;
