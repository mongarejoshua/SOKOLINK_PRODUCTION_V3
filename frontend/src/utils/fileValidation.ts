export interface FileValidationOptions {
  accept?: readonly string[];
  maxSizeBytes?: number;
}

export function validateFile(
  file: File,
  { accept, maxSizeBytes }: FileValidationOptions = {},
): string | null {
  if (
    accept?.length &&
    !accept.some((type) =>
      type.startsWith('.')
        ? file.name.toLowerCase().endsWith(type.toLowerCase())
        : type.endsWith('/*')
          ? file.type.startsWith(type.slice(0, -1))
          : file.type === type,
    )
  ) {
    return 'Choose a file in one of the permitted formats.';
  }

  if (maxSizeBytes !== undefined && file.size > maxSizeBytes) {
    return `File must be no larger than ${formatFileSize(maxSizeBytes)}.`;
  }

  return null;
}

export function formatFileSize(bytes: number): string {
  if (!Number.isFinite(bytes) || bytes < 0) {
    return 'an allowed size';
  }
  if (bytes < 1024) {
    return `${bytes} bytes`;
  }
  const units = ['KB', 'MB', 'GB'];
  let size = bytes / 1024;
  let unitIndex = 0;
  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex += 1;
  }
  return `${Number(size.toFixed(1))} ${units[unitIndex]}`;
}
