import { useState, useRef, useCallback, useEffect } from "react";
import Camera from "./Camera";
import FilterSelector from "./FilterSelector";
import GridSelector, { gridLayouts } from "./GridSelector";
import BackgroundSelector, { backgrounds } from "./BackgroundSelector";
import FrameSelector, { frames } from "./FrameSelector";
import StickerSelector from "./StickerSelector";
import TextOverlayPanel from "./TextOverlayPanel";
import PhotoPreview from "./PhotoPreview";

function PhotoBooth() {
  const cameraRef = useRef(null);
  const [filter, setFilter] = useState("none");
  const [grid, setGrid] = useState(gridLayouts[0]);
  const [background, setBackground] = useState(backgrounds[0]);
  const [customBackgrounds, setCustomBackgrounds] = useState([]);
  const [frame, setFrame] = useState(frames[0]);
  const [customFrames, setCustomFrames] = useState([]);
  const [photos, setPhotos] = useState([]);
  const [isCapturing, setIsCapturing] = useState(false);
  const [countdown, setCountdown] = useState(null);
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0);

  // Stickers and Text overlays
  const [stickers, setStickers] = useState([]);
  const [texts, setTexts] = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  // Control panel tab
  const [activeTab, setActiveTab] = useState("style"); // 'style' | 'frame' | 'decor'

  const handleAddCustomBackground = useCallback((newBg) => {
    setCustomBackgrounds((prev) => [...prev, newBg]);
  }, []);

  const handleAddCustomFrame = useCallback((newFrame) => {
    setCustomFrames((prev) => [...prev, newFrame]);
  }, []);

  const handleAddSticker = useCallback((emoji) => {
    const newSticker = {
      id: `sticker-${Date.now()}`,
      content: emoji,
      x: 250 + Math.random() * 100,
      y: 200 + Math.random() * 100,
      fontSize: 40,
      rotation: 0,
    };
    setStickers((prev) => [...prev, newSticker]);
    setSelectedId(newSticker.id);
  }, []);

  const handleAddText = useCallback((textConfig) => {
    const newText = {
      id: `text-${Date.now()}`,
      ...textConfig,
      x: 200 + Math.random() * 100,
      y: 250 + Math.random() * 100,
      rotation: 0,
    };
    setTexts((prev) => [...prev, newText]);
    setSelectedId(newText.id);
  }, []);

  // Handle grid change - preserve existing photos
  useEffect(() => {
    setPhotos((prevPhotos) => {
      // Keep existing photos, just adjust array size
      const newPhotos = Array(grid.total).fill(null);
      // Copy existing photos to new array (up to the new total)
      for (let i = 0; i < Math.min(prevPhotos.length, grid.total); i++) {
        newPhotos[i] = prevPhotos[i];
      }
      return newPhotos;
    });
  }, [grid.total]);

  // Update currentPhotoIndex when photos change - find first empty slot
  useEffect(() => {
    const firstEmptyIndex = photos.findIndex((p) => p === null);
    if (firstEmptyIndex !== -1) {
      setCurrentPhotoIndex(firstEmptyIndex);
    } else {
      // All slots filled
      setCurrentPhotoIndex(photos.length);
    }
  }, [photos]);

  const captureWithCountdown = useCallback(async () => {
    if (isCapturing || currentPhotoIndex >= grid.total) return;

    setIsCapturing(true);

    for (let i = 3; i > 0; i--) {
      setCountdown(i);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }

    setCountdown(null);

    const imageSrc = cameraRef.current?.getScreenshot();
    if (imageSrc) {
      setPhotos((prev) => {
        const newPhotos = [...prev];
        newPhotos[currentPhotoIndex] = imageSrc;
        return newPhotos;
      });
      setCurrentPhotoIndex((prev) => prev + 1);
    }

    setIsCapturing(false);
  }, [isCapturing, currentPhotoIndex, grid.total]);

  const captureAll = useCallback(async () => {
    if (isCapturing) return;

    setPhotos(Array(grid.total).fill(null));
    setCurrentPhotoIndex(0);

    for (let i = 0; i < grid.total; i++) {
      setIsCapturing(true);

      for (let c = 3; c > 0; c--) {
        setCountdown(c);
        await new Promise((resolve) => setTimeout(resolve, 1000));
      }

      setCountdown(null);

      const imageSrc = cameraRef.current?.getScreenshot();
      if (imageSrc) {
        setPhotos((prev) => {
          const newPhotos = [...prev];
          newPhotos[i] = imageSrc;
          return newPhotos;
        });
        setCurrentPhotoIndex(i + 1);
      }

      if (i < grid.total - 1) {
        await new Promise((resolve) => setTimeout(resolve, 500));
      }
    }

    setIsCapturing(false);
  }, [isCapturing, grid.total]);

  const resetPhotos = useCallback(() => {
    setPhotos(Array(grid.total).fill(null));
    setCurrentPhotoIndex(0);
  }, [grid.total]);

  const clearDecorations = useCallback(() => {
    setStickers([]);
    setTexts([]);
    setSelectedId(null);
  }, []);

  const capturedCount = photos.filter((p) => p !== null).length;
  const allCaptured = capturedCount === grid.total;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">
          Photobooth
        </h1>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Panel - Camera & Controls */}
          <div className="space-y-6">
            {/* Camera View */}
            <div className="relative">
              <Camera ref={cameraRef} filter={filter} />

              {/* Countdown Overlay */}
              {countdown && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-lg">
                  <span className="text-8xl font-bold text-white animate-pulse">
                    {countdown}
                  </span>
                </div>
              )}

              {/* Photo Counter */}
              <div className="absolute top-4 right-4 bg-black/60 text-white px-3 py-1 rounded-full text-sm">
                {capturedCount} / {grid.total}
              </div>
            </div>

            {/* Capture Buttons */}
            <div className="flex gap-3">
              <button
                onClick={captureWithCountdown}
                disabled={isCapturing || allCaptured}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  isCapturing || allCaptured
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-purple-600 text-white hover:bg-purple-700 active:scale-95"
                }`}
              >
                {isCapturing ? "Memotret..." : "Ambil Foto"}
              </button>

              <button
                onClick={captureAll}
                disabled={isCapturing}
                className={`flex-1 py-3 rounded-lg font-semibold transition-all ${
                  isCapturing
                    ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                    : "bg-blue-600 text-white hover:bg-blue-700 active:scale-95"
                }`}
              >
                {isCapturing ? "Memotret..." : `Ambil ${grid.total} Foto`}
              </button>

              {capturedCount > 0 && (
                <button
                  onClick={resetPhotos}
                  disabled={isCapturing}
                  className="px-4 py-3 rounded-lg font-semibold bg-red-500 text-white hover:bg-red-600 transition-all"
                >
                  Reset
                </button>
              )}
            </div>

            {/* Controls with Tabs */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              {/* Tab Headers */}
              <div className="flex border-b">
                <button
                  onClick={() => setActiveTab("style")}
                  className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                    activeTab === "style"
                      ? "bg-purple-50 text-purple-700 border-b-2 border-purple-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Style
                </button>
                <button
                  onClick={() => setActiveTab("frame")}
                  className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                    activeTab === "frame"
                      ? "bg-purple-50 text-purple-700 border-b-2 border-purple-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Frame
                </button>
                <button
                  onClick={() => setActiveTab("decor")}
                  className={`flex-1 py-3 text-sm font-semibold transition-colors ${
                    activeTab === "decor"
                      ? "bg-purple-50 text-purple-700 border-b-2 border-purple-600"
                      : "text-gray-500 hover:text-gray-700"
                  }`}
                >
                  Dekorasi
                </button>
              </div>

              {/* Tab Content */}
              <div className="p-6 space-y-4 max-h-[500px] overflow-y-auto">
                {activeTab === "style" && (
                  <>
                    <FilterSelector
                      selectedFilter={filter}
                      onFilterChange={setFilter}
                    />

                    <GridSelector selectedGrid={grid} onGridChange={setGrid} />

                    <BackgroundSelector
                      selectedBackground={background}
                      onBackgroundChange={setBackground}
                      customBackgrounds={customBackgrounds}
                      onAddCustomBackground={handleAddCustomBackground}
                    />
                  </>
                )}

                {activeTab === "frame" && (
                  <FrameSelector
                    selectedFrame={frame}
                    onFrameChange={setFrame}
                    customFrames={customFrames}
                    onAddCustomFrame={handleAddCustomFrame}
                  />
                )}

                {activeTab === "decor" && (
                  <>
                    <StickerSelector onAddSticker={handleAddSticker} />

                    <div className="border-t pt-4">
                      <TextOverlayPanel onAddText={handleAddText} />
                    </div>

                    {(stickers.length > 0 || texts.length > 0) && (
                      <div className="border-t pt-4">
                        <button
                          onClick={clearDecorations}
                          className="w-full py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                        >
                          Hapus Semua Sticker & Teks
                        </button>
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right Panel - Preview */}
          <div className="space-y-4">
            <PhotoPreview
              photos={photos}
              grid={grid}
              background={background}
              filter={filter}
              template={frame}
              stickers={stickers}
              texts={texts}
              onStickersChange={setStickers}
              onTextsChange={setTexts}
              selectedId={selectedId}
              onSelectElement={setSelectedId}
            />

            {/* Thumbnail Grid */}
            <div className="grid grid-cols-4 gap-2">
              {photos.map((photo, index) => (
                <div
                  key={index}
                  className={`aspect-[4/3] rounded-lg overflow-hidden border-2 ${
                    photo
                      ? "border-green-400"
                      : index === currentPhotoIndex
                        ? "border-purple-400 border-dashed"
                        : "border-gray-200"
                  } bg-gray-100`}
                >
                  {photo ? (
                    <img
                      src={photo}
                      alt={`Foto ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                      {index + 1}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PhotoBooth;
