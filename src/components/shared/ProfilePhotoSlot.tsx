import { useRef, useState } from 'react';
import { Camera, Trash2 } from 'lucide-react';

interface ProfilePhotoSlotProps {
  name: string;
  photoDataUrl: string | null;
  onPhotoChange: (dataUrl: string | null) => void;
  variant: 'dark-sapphire' | 'light-cobalt' | 'light-teal' | 'dark-amber';
  size?: 'md' | 'lg';
}

function resizeImageToDataUrl(file: File, maxSize = 480): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read image file.'));
    reader.onload = () => {
      const result = typeof reader.result === 'string' ? reader.result : '';
      if (!result) {
        reject(new Error('Invalid image data.'));
        return;
      }
      const img = new Image();
      img.onerror = () => reject(new Error('Unsupported image format.'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const width = Math.max(1, Math.round(img.width * scale));
        const height = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(result);
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.85));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  });
}

export function ProfilePhotoSlot({
  name,
  photoDataUrl,
  onPhotoChange,
  variant,
  size = 'lg',
}: ProfilePhotoSlotProps) {
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [imageBroken, setImageBroken] = useState(false);

  const cleaned = name
    .replace(/^(prof\.?|dr\.?|mr\.?|ms\.?|mrs\.?)\s+/i, '')
    .replace(/[\[\]]/g, '')
    .trim();
  const initial = (cleaned.charAt(0) || 'F').toUpperCase();

  const isDark = variant === 'dark-sapphire' || variant === 'dark-amber';

  const frameClass = (() => {
    switch (variant) {
      case 'dark-sapphire':
        return 'bg-slate-900/70 border-white/15 text-slate-100';
      case 'light-cobalt':
        return 'bg-white/80 border-slate-900/10 text-slate-900';
      case 'light-teal':
        return 'bg-white/85 border-slate-900/10 text-slate-900';
      case 'dark-amber':
        return 'bg-zinc-900/80 border-white/12 text-zinc-100';
    }
  })();

  const accentTextClass = (() => {
    switch (variant) {
      case 'dark-sapphire':
        return 'text-blue-400';
      case 'light-cobalt':
        return 'text-blue-700';
      case 'light-teal':
        return 'text-teal-700';
      case 'dark-amber':
        return 'text-amber-400';
    }
  })();

  const buttonClass = isDark
    ? 'bg-slate-900/90 text-slate-100 border-white/15 hover:bg-slate-800'
    : 'bg-white/95 text-slate-800 border-slate-200 hover:bg-slate-50';

  const sizeClass =
    size === 'lg'
      ? 'h-48 w-48 sm:h-56 sm:w-56 rounded-3xl'
      : 'h-32 w-32 sm:h-36 sm:w-36 rounded-2xl';

  const handleFile = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('Please select a valid image file.');
      return;
    }
    try {
      setUploadError(null);
      setImageBroken(false);
      const dataUrl = await resizeImageToDataUrl(file);
      onPhotoChange(dataUrl);
    } catch {
      setUploadError('Could not load that image. Try a JPG or PNG.');
    }
  };

  return (
    <div className="flex flex-col items-start gap-3">
      <div
        className={`group relative overflow-hidden border backdrop-blur-md transition-transform duration-300 ${sizeClass} ${frameClass}`}
      >
        {photoDataUrl && !imageBroken ? (
          <img
            src={photoDataUrl}
            alt={`${name} faculty photo`}
            referrerPolicy="no-referrer"
            onError={() => setImageBroken(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
            <div
              className={`font-display-serif text-5xl font-semibold tracking-tight ${accentTextClass}`}
            >
              {initial}
            </div>
            <p
              className={`mt-2 text-xs font-medium ${
                isDark ? 'text-slate-400' : 'text-slate-500'
              }`}
            >
              Faculty Photo
            </p>
            <p
              className={`mt-0.5 text-[11px] ${
                isDark ? 'text-slate-500' : 'text-slate-400'
              }`}
            >
              Placeholder slot
            </p>
          </div>
        )}

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
          aria-label="Upload faculty photo"
        />
      </div>

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 ${buttonClass}`}
        >
          <Camera className="h-3.5 w-3.5" aria-hidden="true" />
          {photoDataUrl && !imageBroken ? 'Change Photo' : 'Upload Photo'}
        </button>
        {photoDataUrl && (
          <button
            type="button"
            onClick={() => {
              setImageBroken(false);
              setUploadError(null);
              onPhotoChange(null);
            }}
            className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${buttonClass}`}
            aria-label="Remove faculty photo"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Remove
          </button>
        )}
      </div>

      {uploadError && (
        <p
          role="alert"
          className={`text-xs ${isDark ? 'text-rose-300' : 'text-rose-700'}`}
        >
          {uploadError}
        </p>
      )}
    </div>
  );
}
