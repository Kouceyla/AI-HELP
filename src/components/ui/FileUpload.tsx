"use client";

import React, { useRef, useState } from 'react';
import { UploadCloud, FileAudio, X } from 'lucide-react';
import { cn } from '@/lib/utils';

interface FileUploadProps {
  onFileSelect: (file: File | null) => void;
  accept?: string;
}

export default function FileUpload({ onFileSelect, accept }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragging(true);
    } else if (e.type === "dragleave") {
      setIsDragging(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      validateAndSetFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      validateAndSetFile(e.target.files[0]);
    }
  };

  const validateAndSetFile = (file: File) => {
    // Ici on peut ajouter des vérifications de taille/type
    setSelectedFile(file);
    onFileSelect(file);
  };

  const clearFile = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSelectedFile(null);
    onFileSelect(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div
      onClick={() => fileInputRef.current?.click()}
      onDragEnter={handleDrag}
      onDragLeave={handleDrag}
      onDragOver={handleDrag}
      onDrop={handleDrop}
      className={cn(
        "relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-xl transition-all cursor-pointer bg-gray-50",
        isDragging 
          ? "border-blue-500 bg-blue-50 ring-4 ring-blue-100" 
          : "border-gray-300 hover:border-gray-400 hover:bg-gray-100",
        selectedFile && "border-green-500 bg-green-50"
      )}
    >
      <input
        ref={fileInputRef}
        type="file"
        className="hidden"
        accept={accept}
        onChange={handleChange}
      />

      {selectedFile ? (
        <div className="flex flex-col items-center text-center animate-in fade-in zoom-in duration-300">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-4">
            <FileAudio size={32} />
          </div>
          <p className="text-lg font-semibold text-gray-900">{selectedFile.name}</p>
          <p className="text-sm text-gray-500">{(selectedFile.size / 1024 / 1024).toFixed(2)} MB</p>
          <button 
            onClick={clearFile}
            className="mt-4 px-4 py-2 bg-white text-red-500 text-sm font-medium rounded-lg border border-red-100 shadow-sm hover:bg-red-50"
          >
            Retirer le fichier
          </button>
        </div>
      ) : (
        <div className="flex flex-col items-center text-center p-6">
          <div className="w-12 h-12 bg-gray-200 text-gray-500 rounded-full flex items-center justify-center mb-4">
            <UploadCloud size={24} />
          </div>
          <p className="mb-2 text-sm text-gray-500">
            <span className="font-semibold text-blue-600">Cliquez pour upload</span> ou glissez-déposez
          </p>
          <p className="text-xs text-gray-400">MP3, WAV, M4A (Max 25MB)</p>
        </div>
      )}
    </div>
  );
}