import { useState, useCallback } from "react";
import Cropper, { type Area, type Point } from "react-easy-crop";

import { Button } from "@/shared/components/Button";
import { getCroppedImage } from "../utils/cropImage";

interface PhotoCropModalProps {
  imageSrc: string;
  onCancel: () => void;
  onSave: (croppedImage: string) => void;
}

export const PhotoCropModal = ({
  imageSrc,
  onCancel,
  onSave,
}: PhotoCropModalProps) => {
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedArea, setCroppedArea] = useState<Area | null>(null);

  const handleCropComplete = useCallback(
    (_croppedAreaPercent: Area, croppedAreaPixels: Area) => {
      setCroppedArea(croppedAreaPixels);
    },
    [],
  );

  const handleSave = async () => {
    if (!croppedArea) return;
    const croppedImage = await getCroppedImage(imageSrc, croppedArea);
    onSave(croppedImage);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-sm rounded-xl bg-white p-4 shadow-lg">
        <p className="mb-3 text-sm font-medium text-slate-700">
          Adjust Photo
        </p>

        <div className="relative h-64 w-full overflow-hidden rounded-lg bg-slate-100">
          <Cropper
            image={imageSrc}
            crop={crop}
            zoom={zoom}
            aspect={1}
            cropShape="round"
            showGrid={false}
            onCropChange={setCrop}
            onZoomChange={setZoom}
            onCropComplete={handleCropComplete}
          />
        </div>

        <div className="mt-4">
          <label
            htmlFor="zoom"
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            Zoom
          </label>
          <input
            id="zoom"
            type="range"
            min={1}
            max={3}
            step={0.1}
            value={zoom}
            onChange={(event) => setZoom(Number(event.target.value))}
            className="w-full"
          />
        </div>

        <p className="mt-2 text-xs text-slate-400">
          Drag the photo to move it left, right, up or down.
        </p>

        <div className="mt-4 flex justify-end gap-2">
          <Button
            type="button"
            onClick={onCancel}
            className="bg-slate-200 text-slate-700 hover:bg-slate-300"
          >
            Cancel
          </Button>
          <Button type="button" onClick={handleSave}>
            Save
          </Button>
        </div>
      </div>
    </div>
  );
};
