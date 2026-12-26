"use client";

import { CldUploadWidget } from "next-cloudinary";

type Props = {
  onUploaded: (url: string) => void;
};

export default function ImageUploader({ onUploaded }: Props) {
  return (
    <CldUploadWidget
      uploadPreset={process.env.NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET}
      options={{
        maxFiles: 1,
        sources: ["local", "camera"],
        clientAllowedFormats: ["jpg", "jpeg", "png", "webp"],
        maxFileSize: 5000000, // 5 MB
      }}
      onSuccess={(result) => {
        if (typeof result.info === "object" && result.info?.secure_url) {
          onUploaded(result.info.secure_url);
        }
      }}
    >
      {({ open }) => (
        <button
          type="button"
          onClick={() => open()}
          className="rounded-lg bg-orange-600 px-4 py-2 text-white hover:bg-orange-700"
        >
          Photo upload karein
        </button>
      )}
    </CldUploadWidget>
  );
}