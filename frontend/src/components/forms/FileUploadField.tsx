import { useEffect, useId, useRef, useState } from 'react';
import type { UseFormRegisterReturn } from 'react-hook-form';
import { formatFileSize, validateFile } from '@/utils/fileValidation';

interface PreviewFile {
  file: File;
  previewUrl?: string;
}

export function FileUploadField({
  label,
  accept,
  maxSizeBytes,
  multiple = false,
  disabled = false,
  error,
  hint,
  onFilesChange,
  progress,
  registration,
  required = false,
  readOnly = false,
}: {
  label: string;
  accept?: readonly string[];
  maxSizeBytes?: number;
  multiple?: boolean;
  disabled?: boolean;
  error?: string;
  hint?: string;
  progress?: number;
  onFilesChange: (files: readonly File[]) => void;
  registration?: UseFormRegisterReturn;
  required?: boolean;
  readOnly?: boolean;
}) {
  const inputId = useId();
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;
  const [files, setFiles] = useState<PreviewFile[]>([]);
  const previewUrls = useRef(new Set<string>());
  const [validationError, setValidationError] = useState<string>();
  const [isDragging, setIsDragging] = useState(false);
  const validationMessage = validationError ?? error;
  const isDisabled = disabled || readOnly;
  const acceptedTypes = accept?.join(',');

  useEffect(
    () => () => {
      previewUrls.current.forEach((previewUrl) =>
        URL.revokeObjectURL(previewUrl),
      );
      previewUrls.current.clear();
    },
    [],
  );

  function addFiles(fileList: FileList | readonly File[]) {
    const selected = Array.from(fileList);
    const invalid = selected
      .map((file) => validateFile(file, { accept, maxSizeBytes }))
      .find(Boolean);
    if (invalid) {
      setValidationError(invalid);
      return;
    }

    setValidationError(undefined);
    const newFiles = selected.map((file): PreviewFile => {
      if (!file.type.startsWith('image/')) return { file };
      const previewUrl = URL.createObjectURL(file);
      previewUrls.current.add(previewUrl);
      return { file, previewUrl };
    });
    if (!multiple) {
      files.forEach(({ previewUrl }) => {
        if (previewUrl) {
          URL.revokeObjectURL(previewUrl);
          previewUrls.current.delete(previewUrl);
        }
      });
    }
    const next = multiple ? [...files, ...newFiles] : newFiles;
    onFilesChange(next.map(({ file }) => file));
    setFiles(next);
  }

  function removeFile(index: number) {
    const removed = files[index];
    if (removed?.previewUrl) {
      URL.revokeObjectURL(removed.previewUrl);
      previewUrls.current.delete(removed.previewUrl);
    }
    const next = files.filter((_, fileIndex) => fileIndex !== index);
    onFilesChange(next.map(({ file }) => file));
    setFiles(next);
  }

  return (
    <div className="mb-3">
      <label className="form-label" htmlFor={inputId}>
        {label}
        {required && <span aria-hidden="true"> *</span>}
        {required && <span className="visually-hidden"> (required)</span>}
      </label>
      <div
        className={`sl-file-dropzone${isDragging ? ' is-dragging' : ''}${validationMessage ? ' has-error' : ''}`}
        onDragOver={(event) => {
          event.preventDefault();
          if (!isDisabled) setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setIsDragging(false);
          if (!isDisabled) addFiles(event.dataTransfer.files);
        }}
      >
        <input
          {...registration}
          ref={registration?.ref}
          className="form-control"
          id={inputId}
          type="file"
          accept={acceptedTypes}
          multiple={multiple}
          required={required}
          disabled={isDisabled}
          aria-readonly={readOnly || undefined}
          aria-invalid={Boolean(validationMessage)}
          aria-describedby={
            [
              hint && !validationMessage ? hintId : undefined,
              validationMessage ? errorId : undefined,
            ]
              .filter(Boolean)
              .join(' ') || undefined
          }
          onBlur={registration?.onBlur}
          onChange={(event) => {
            if (event.currentTarget.files) addFiles(event.currentTarget.files);
            registration?.onChange(event);
            event.currentTarget.value = '';
          }}
        />
        <p className="small text-secondary mb-0">
          Drop files here or choose files above.
          {maxSizeBytes !== undefined &&
            ` Maximum size ${formatFileSize(maxSizeBytes)}.`}
        </p>
      </div>
      {hint && !validationMessage && (
        <div id={hintId} className="form-text">
          {hint}
        </div>
      )}
      {validationMessage && (
        <div id={errorId} className="invalid-feedback d-block" role="alert">
          {validationMessage}
        </div>
      )}
      {files.length > 0 && (
        <ul className="list-group mt-3" aria-label="Selected files">
          {files.map(({ file, previewUrl }, index) => (
            <li
              className="list-group-item d-flex align-items-center gap-3"
              key={`${file.name}-${file.lastModified}-${index}`}
            >
              {previewUrl && (
                <img
                  src={previewUrl}
                  alt={`Preview of ${file.name}`}
                  className="sl-file-preview"
                />
              )}
              <span className="min-w-0 flex-grow-1 text-break">
                {file.name}{' '}
                <span className="text-secondary">
                  ({formatFileSize(file.size)})
                </span>
              </span>
              <button
                className="btn btn-outline-danger btn-sm"
                type="button"
                disabled={isDisabled}
                onClick={() => removeFile(index)}
                aria-label={`Remove ${file.name}`}
              >
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
      {progress !== undefined && (
        <div className="progress mt-3" aria-label="Upload progress">
          <div
            className="progress-bar"
            role="progressbar"
            aria-valuenow={Math.min(100, Math.max(0, progress))}
            aria-valuemin={0}
            aria-valuemax={100}
            style={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
          >
            {Math.round(Math.min(100, Math.max(0, progress)))}%
          </div>
        </div>
      )}
    </div>
  );
}
