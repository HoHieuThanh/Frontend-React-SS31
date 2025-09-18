import MDEditor from "@uiw/react-md-editor";
import React from "react";

interface Props {
  value: string;
  onChange: (val: string | undefined) => void;
}

const MarkdownEditor: React.FC<Props> = ({ value, onChange }) => {
  return (
    <div className="mt-2" data-color-mode="light">
      <MDEditor value={value} onChange={onChange} height={200} />
    </div>
  );
};

export default MarkdownEditor;
