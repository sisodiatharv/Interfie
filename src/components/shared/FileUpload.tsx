import { type FC, useState, useRef, type DragEvent, type ChangeEvent } from 'react';
import { Upload, File, X } from 'lucide-react';

interface FileUploadProps {
  onFileSelect?: (file: File) => void;
  accept?: string;
  label?: string;
  description?: string;
  currentFile?: string | null;
}

export const FileUpload: FC<FileUploadProps> = ({
  onFileSelect,
  accept = '.pdf,.doc,.docx',
  label = 'Upload your resume',
  description = 'Drag & drop your file here, or click to browse',
  currentFile = null,
}) => {
  const [isDragOver, setIsDragOver] = useState(false);
  const [fileName, setFileName] = useState<string | null>(currentFile);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: DragEvent) => {
    e.preventDefault();
    setIsDragOver(true);
  };

  const handleDragLeave = (e: DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
  };

  const handleDrop = (e: DragEvent) => {
    e.preventDefault();
    setIsDragOver(false);
    const file = e.dataTransfer.files[0];
    if (file) {
      setFileName(file.name);
      onFileSelect?.(file);
    }
  };

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      onFileSelect?.(file);
    }
  };

  const handleRemove = () => {
    setFileName(null);
    if (inputRef.current) inputRef.current.value = '';
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={() => !fileName && inputRef.current?.click()}
      className={`
        relative flex flex-col items-center justify-center rounded-2xl border-2 border-dashed
        px-6 py-12 transition-all duration-200 cursor-pointer
        ${isDragOver
          ? 'border-blue-500 bg-blue-50/50'
          : fileName
            ? 'border-gray-300 bg-gray-50/50'
            : 'border-gray-300 hover:border-gray-400 bg-white'
        }
      `}
    >
      <input
        ref={inputRef}
        type="file"
        accept={accept}
        onChange={handleChange}
        className="hidden"
      />

      {fileName ? (
        <div className="flex items-center gap-3">
          <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-blue-50">
            <File size={20} className="text-blue-500" />
          </div>
          <div>
            <p className="text-sm font-medium text-gray-900">{fileName}</p>
            <p className="text-xs text-gray-500">Ready for upload</p>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); handleRemove(); }}
            className="ml-2 p-1 rounded-full hover:bg-gray-200 transition-colors"
          >
            <X size={16} className="text-gray-400" />
          </button>
        </div>
      ) : (
        <>
          <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-gray-100 mb-4">
            <Upload size={24} className="text-gray-400" />
          </div>
          <p className="text-sm font-medium text-gray-700">{label}</p>
          <p className="mt-1 text-xs text-gray-400">{description}</p>
          <p className="mt-3 text-xs text-gray-400">PDF, DOC, or DOCX up to 10MB</p>
        </>
      )}
    </div>
  );
};

export default FileUpload;
