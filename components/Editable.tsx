
import React, { useEffect, useRef } from 'react';
import { Pencil, Trash2, Plus, Upload, Image as ImageIcon } from 'lucide-react';

interface EditableTextProps {
  value: string;
  onChange: (val: string) => void;
  isEditing: boolean;
  className?: string;
  multiline?: boolean;
  placeholder?: string;
  label?: string;
}

export const EditableText: React.FC<EditableTextProps> = ({
  value,
  onChange,
  isEditing,
  className = "",
  multiline = false,
  placeholder = "",
  label
}) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (isEditing && multiline && textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = textareaRef.current.scrollHeight + 'px';
    }
  }, [value, isEditing, multiline]);

  if (!isEditing) {
    // Render newlines as <br /> for display
    return (
      <span className={`whitespace-pre-wrap ${className}`}>
        {value || <span className="text-gray-400 italic">{placeholder}</span>}
      </span>
    );
  }

  const baseInputStyles = "w-full bg-white border border-stone-300 rounded px-2 py-1 focus:outline-none focus:ring-2 focus:ring-forest-500 text-stone-800 transition-all";

  return (
    <div className="w-full">
      {label && <label className="block text-xs text-stone-500 mb-1">{label}</label>}
      {multiline ? (
        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${baseInputStyles} resize-none overflow-hidden min-h-[100px] ${className}`}
          placeholder={placeholder}
          rows={3}
        />
      ) : (
        <input
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className={`${baseInputStyles} ${className}`}
          placeholder={placeholder}
        />
      )}
    </div>
  );
};

interface ImageUploaderProps {
  src?: string;
  onChange: (base64: string) => void;
  isEditing: boolean;
  placeholderType: 'map' | 'chart' | 'plot';
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ src, onChange, isEditing, placeholderType }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onChange(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const DefaultPlaceholder = () => (
    <div className="w-full h-full flex items-center justify-center text-stone-400 bg-stone-100/50">
       <div className="text-center">
         <ImageIcon className="mx-auto mb-2 opacity-50" size={32} />
         <span className="text-xs uppercase tracking-widest">{placeholderType} Placeholder</span>
       </div>
    </div>
  );

  return (
    <div className="w-full h-full relative group">
      {src ? (
        <img src={src} alt="Figure" className="w-full h-full object-contain" />
      ) : (
        <DefaultPlaceholder />
      )}

      {isEditing && (
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity rounded-lg">
          <button 
            onClick={() => fileInputRef.current?.click()}
            className="bg-white text-stone-800 px-4 py-2 rounded-full font-medium shadow-lg flex items-center gap-2 hover:bg-forest-50"
          >
            <Upload size={18} />
            Upload Image
          </button>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            className="hidden" 
          />
        </div>
      )}
    </div>
  );
};

interface SectionWrapperProps {
  title: string;
  children: React.ReactNode;
  icon?: React.ReactNode;
}

export const SectionWrapper: React.FC<SectionWrapperProps> = ({ title, children, icon }) => (
  <section className="mb-12 scroll-mt-20" id={title.toLowerCase().replace(/\s/g, '-')}>
    <div className="flex items-center gap-3 mb-6 border-b border-forest-200 pb-2">
      {icon && <span className="text-forest-600">{icon}</span>}
      <h2 className="text-2xl font-serif font-bold text-forest-800">{title}</h2>
    </div>
    <div className="pl-2 md:pl-4">
      {children}
    </div>
  </section>
);

interface ListManagerProps {
  onAdd: () => void;
  isEditing: boolean;
  label: string;
}

export const ListManager: React.FC<ListManagerProps> = ({ onAdd, isEditing, label }) => {
  if (!isEditing) return null;
  return (
    <button
      onClick={onAdd}
      className="mt-4 flex items-center gap-2 text-sm font-medium text-forest-600 hover:text-forest-700 hover:bg-forest-50 px-3 py-1.5 rounded transition-colors"
    >
      <Plus size={16} />
      Add {label}
    </button>
  );
};

interface DeleteButtonProps {
  onDelete: () => void;
  isEditing: boolean;
}

export const DeleteButton: React.FC<DeleteButtonProps> = ({ onDelete, isEditing }) => {
  if (!isEditing) return null;
  return (
    <button
      onClick={onDelete}
      className="absolute -right-2 top-0 p-1.5 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-full transition-colors opacity-100"
      title="Delete item"
    >
      <Trash2 size={16} />
    </button>
  );
};
