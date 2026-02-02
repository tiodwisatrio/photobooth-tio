import { useRef, useEffect, useCallback, useState } from "react";
import {
  Stage,
  Layer,
  Image as KonvaImage,
  Rect,
  Group,
  Text,
  Transformer,
} from "react-konva";

// Draggable Sticker Component
function DraggableSticker({
  sticker,
  isSelected,
  onSelect,
  onChange,
  onDelete,
}) {
  const textRef = useRef();
  const trRef = useRef();

  useEffect(() => {
    if (isSelected && trRef.current && textRef.current) {
      trRef.current.nodes([textRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <Text
        ref={textRef}
        id={sticker.id}
        x={sticker.x}
        y={sticker.y}
        text={sticker.content}
        fontSize={sticker.fontSize || 40}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          onChange({
            ...sticker,
            x: e.target.x(),
            y: e.target.y(),
          });
        }}
        onTransformEnd={(e) => {
          const node = textRef.current;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();

          node.scaleX(1);
          node.scaleY(1);

          onChange({
            ...sticker,
            x: node.x(),
            y: node.y(),
            fontSize: Math.max(
              20,
              (sticker.fontSize || 40) * Math.max(scaleX, scaleY),
            ),
            rotation: node.rotation(),
          });
        }}
        rotation={sticker.rotation || 0}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          flipEnabled={false}
          boundBoxFunc={(oldBox, newBox) => {
            if (Math.abs(newBox.width) < 20 || Math.abs(newBox.height) < 20) {
              return oldBox;
            }
            return newBox;
          }}
        />
      )}
    </>
  );
}

// Draggable Text Component
function DraggableText({ textObj, isSelected, onSelect, onChange, onDelete }) {
  const textRef = useRef();
  const trRef = useRef();

  useEffect(() => {
    if (isSelected && trRef.current && textRef.current) {
      trRef.current.nodes([textRef.current]);
      trRef.current.getLayer().batchDraw();
    }
  }, [isSelected]);

  return (
    <>
      <Text
        ref={textRef}
        id={textObj.id}
        x={textObj.x}
        y={textObj.y}
        text={textObj.text}
        fontSize={textObj.fontSize}
        fontFamily={textObj.fontFamily}
        fill={textObj.fill}
        stroke={textObj.stroke}
        strokeWidth={textObj.strokeWidth}
        draggable
        onClick={onSelect}
        onTap={onSelect}
        onDragEnd={(e) => {
          onChange({
            ...textObj,
            x: e.target.x(),
            y: e.target.y(),
          });
        }}
        onTransformEnd={(e) => {
          const node = textRef.current;
          const scaleX = node.scaleX();
          const scaleY = node.scaleY();

          node.scaleX(1);
          node.scaleY(1);

          onChange({
            ...textObj,
            x: node.x(),
            y: node.y(),
            fontSize: Math.max(12, textObj.fontSize * Math.max(scaleX, scaleY)),
            rotation: node.rotation(),
          });
        }}
        rotation={textObj.rotation || 0}
      />
      {isSelected && (
        <Transformer
          ref={trRef}
          flipEnabled={false}
          boundBoxFunc={(oldBox, newBox) => {
            if (Math.abs(newBox.width) < 20 || Math.abs(newBox.height) < 20) {
              return oldBox;
            }
            return newBox;
          }}
        />
      )}
    </>
  );
}

function PhotoPreview({
  photos,
  grid,
  background,
  filter,
  template,
  stickers = [],
  texts = [],
  onStickersChange,
  onTextsChange,
  selectedId,
  onSelectElement,
  onDownload,
}) {
  const stageRef = useRef(null);
  const containerRef = useRef(null);
  const [loadedPhotos, setLoadedPhotos] = useState([]);
  const [bgImage, setBgImage] = useState(null);
  const [patternCanvas, setPatternCanvas] = useState(null);
  const [templateImage, setTemplateImage] = useState(null);
  const [templateCanvas, setTemplateCanvas] = useState(null);
  const [templateOverlayCanvas, setTemplateOverlayCanvas] = useState(null);

  const canvasWidth = 600;
  const padding = 50;
  const gap = 12;

  const photoWidth =
    (canvasWidth - padding * 2 - gap * (grid.cols - 1)) / grid.cols;
  const photoHeight = photoWidth * 0.75;
  const canvasHeight =
    padding * 2 + photoHeight * grid.rows + gap * (grid.rows - 1);

  // Load photo images
  useEffect(() => {
    const loadImages = async () => {
      const loaded = await Promise.all(
        photos.map((src) => {
          return new Promise((resolve) => {
            if (!src) {
              resolve(null);
              return;
            }
            const img = new window.Image();
            img.crossOrigin = "anonymous";
            img.onload = () => resolve(img);
            img.onerror = () => resolve(null);
            img.src = src;
          });
        }),
      );
      setLoadedPhotos(loaded);
    };

    loadImages();
  }, [photos]);

  // Load background image if type is image
  useEffect(() => {
    if (background.type === "image" && background.imageUrl) {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.onload = () => setBgImage(img);
      img.onerror = () => setBgImage(null);
      img.src = background.imageUrl;
    } else {
      setBgImage(null);
    }
  }, [background]);

  // Load template image if type is image
  useEffect(() => {
    if (template?.type === "image" && template.imageUrl) {
      const img = new window.Image();
      img.crossOrigin = "anonymous";
      img.onload = () => setTemplateImage(img);
      img.onerror = () => setTemplateImage(null);
      img.src = template.imageUrl;
    } else {
      setTemplateImage(null);
    }
  }, [template]);

  // Create template canvas for built-in templates (background and overlay)
  useEffect(() => {
    if (!template || template.type === "none" || template.type === "image") {
      setTemplateCanvas(null);
      setTemplateOverlayCanvas(null);
      return;
    }

    if (template.type === "builtin") {
      // Render background layer if exists
      if (template.renderBackground) {
        const bgCanvas = document.createElement("canvas");
        bgCanvas.width = canvasWidth;
        bgCanvas.height = canvasHeight;
        const bgCtx = bgCanvas.getContext("2d");
        bgCtx.clearRect(0, 0, canvasWidth, canvasHeight);
        template.renderBackground(bgCtx, canvasWidth, canvasHeight);

        const bgImg = new window.Image();
        bgImg.onload = () => setTemplateCanvas(bgImg);
        bgImg.src = bgCanvas.toDataURL();
      } else {
        setTemplateCanvas(null);
      }

      // Render overlay layer if exists
      if (template.renderOverlay) {
        const overlayCanvas = document.createElement("canvas");
        overlayCanvas.width = canvasWidth;
        overlayCanvas.height = canvasHeight;
        const overlayCtx = overlayCanvas.getContext("2d");
        overlayCtx.clearRect(0, 0, canvasWidth, canvasHeight);
        template.renderOverlay(overlayCtx, canvasWidth, canvasHeight);

        const overlayImg = new window.Image();
        overlayImg.onload = () => setTemplateOverlayCanvas(overlayImg);
        overlayImg.src = overlayCanvas.toDataURL();
      } else {
        setTemplateOverlayCanvas(null);
      }
    }
  }, [template, canvasWidth, canvasHeight]);

  // Create pattern canvas for pattern backgrounds
  useEffect(() => {
    if (background.type !== "pattern") {
      setPatternCanvas(null);
      return;
    }

    const canvas = document.createElement("canvas");
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;
    const ctx = canvas.getContext("2d");

    switch (background.patternType) {
      case "leopard":
        drawLeopardPattern(
          ctx,
          canvasWidth,
          canvasHeight,
          background.baseColor,
          background.spotColor,
        );
        break;
      case "zebra":
        drawZebraPattern(
          ctx,
          canvasWidth,
          canvasHeight,
          background.baseColor,
          background.stripeColor,
        );
        break;
      case "tiger":
        drawTigerPattern(
          ctx,
          canvasWidth,
          canvasHeight,
          background.baseColor,
          background.stripeColor,
        );
        break;
      case "cow":
        drawCowPattern(
          ctx,
          canvasWidth,
          canvasHeight,
          background.baseColor,
          background.spotColor,
        );
        break;
      case "polkadot":
        drawPolkadotPattern(
          ctx,
          canvasWidth,
          canvasHeight,
          background.baseColor,
          background.dotColor,
        );
        break;
      case "hearts":
        drawHeartsPattern(
          ctx,
          canvasWidth,
          canvasHeight,
          background.baseColor,
          background.heartColor,
        );
        break;
      case "stars":
        drawStarsPattern(
          ctx,
          canvasWidth,
          canvasHeight,
          background.baseColor,
          background.starColor,
        );
        break;
      case "stripes":
        drawStripesPattern(
          ctx,
          canvasWidth,
          canvasHeight,
          background.color1,
          background.color2,
        );
        break;
      case "checkerboard":
        drawCheckerboardPattern(
          ctx,
          canvasWidth,
          canvasHeight,
          background.color1,
          background.color2,
        );
        break;
      default:
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, canvasWidth, canvasHeight);
    }

    const img = new window.Image();
    img.onload = () => setPatternCanvas(img);
    img.src = canvas.toDataURL();
  }, [background, canvasWidth, canvasHeight]);

  // Pattern drawing functions
  function drawLeopardPattern(ctx, w, h, baseColor, spotColor) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, w, h);
    const spotSize = 15;
    const spacing = 40;
    for (let y = 0; y < h + spacing; y += spacing) {
      for (let x = 0; x < w + spacing; x += spacing) {
        const offsetX = (y / spacing) % 2 === 0 ? 0 : spacing / 2;
        const px = x + offsetX + (Math.random() - 0.5) * 10;
        const py = y + (Math.random() - 0.5) * 10;
        ctx.beginPath();
        ctx.ellipse(
          px,
          py,
          spotSize,
          spotSize * 0.7,
          Math.random() * Math.PI,
          0,
          Math.PI * 2,
        );
        ctx.strokeStyle = spotColor;
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(
          px,
          py,
          spotSize * 0.4,
          spotSize * 0.3,
          Math.random() * Math.PI,
          0,
          Math.PI * 2,
        );
        ctx.fillStyle = spotColor;
        ctx.fill();
      }
    }
  }

  function drawZebraPattern(ctx, w, h, baseColor, stripeColor) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, w, h);
    const stripeWidth = 12;
    ctx.fillStyle = stripeColor;
    for (let x = 0; x < w + 50; x += stripeWidth * 2.5) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      for (let y = 0; y < h; y += 20) {
        const wave = Math.sin(y * 0.05) * 8;
        ctx.lineTo(x + wave, y);
      }
      ctx.lineTo(x + stripeWidth + Math.sin(h * 0.05) * 8, h);
      for (let y = h; y >= 0; y -= 20) {
        const wave = Math.sin(y * 0.05) * 8;
        ctx.lineTo(x + stripeWidth + wave, y);
      }
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawTigerPattern(ctx, w, h, baseColor, stripeColor) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = stripeColor;
    const stripeWidth = 8;
    for (let x = -50; x < w + 100; x += 35) {
      ctx.beginPath();
      for (let y = 0; y <= h; y += 5) {
        const wave = Math.sin(y * 0.03 + x * 0.01) * 15;
        if (y === 0) ctx.moveTo(x + wave, y);
        else ctx.lineTo(x + wave, y);
      }
      for (let y = h; y >= 0; y -= 5) {
        const wave = Math.sin(y * 0.03 + x * 0.01) * 15;
        ctx.lineTo(x + wave + stripeWidth, y);
      }
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawCowPattern(ctx, w, h, baseColor, spotColor) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = spotColor;
    const numSpots = 15;
    for (let i = 0; i < numSpots; i++) {
      ctx.beginPath();
      ctx.ellipse(
        Math.random() * w,
        Math.random() * h,
        30 + Math.random() * 50,
        25 + Math.random() * 40,
        Math.random() * Math.PI,
        0,
        Math.PI * 2,
      );
      ctx.fill();
    }
  }

  function drawPolkadotPattern(ctx, w, h, baseColor, dotColor) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, w, h);
    const dotRadius = 10;
    const spacing = 35;
    ctx.fillStyle = dotColor;
    for (let y = spacing / 2; y < h; y += spacing) {
      for (let x = spacing / 2; x < w; x += spacing) {
        const offsetX = (Math.floor(y / spacing) % 2) * (spacing / 2);
        ctx.beginPath();
        ctx.arc(x + offsetX, y, dotRadius, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  function drawHeartsPattern(ctx, w, h, baseColor, heartColor) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, w, h);
    const size = 15;
    const spacing = 45;
    ctx.fillStyle = heartColor;
    for (let y = spacing / 2; y < h; y += spacing) {
      for (let x = spacing / 2; x < w; x += spacing) {
        const offsetX = (Math.floor(y / spacing) % 2) * (spacing / 2);
        drawHeart(ctx, x + offsetX, y, size);
      }
    }
  }

  function drawHeart(ctx, x, y, size) {
    ctx.beginPath();
    ctx.moveTo(x, y + size / 4);
    ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + size / 4);
    ctx.bezierCurveTo(
      x - size / 2,
      y + size / 2,
      x,
      y + size * 0.75,
      x,
      y + size,
    );
    ctx.bezierCurveTo(
      x,
      y + size * 0.75,
      x + size / 2,
      y + size / 2,
      x + size / 2,
      y + size / 4,
    );
    ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size / 4);
    ctx.fill();
  }

  function drawStarsPattern(ctx, w, h, baseColor, starColor) {
    ctx.fillStyle = baseColor;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = starColor;
    for (let i = 0; i < 50; i++) {
      drawStar(
        ctx,
        Math.random() * w,
        Math.random() * h,
        5,
        2 + Math.random() * 4,
        1 + Math.random() * 2,
      );
    }
  }

  function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius) {
    let rot = (Math.PI / 2) * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(
        cx + Math.cos(rot) * outerRadius,
        cy + Math.sin(rot) * outerRadius,
      );
      rot += step;
      ctx.lineTo(
        cx + Math.cos(rot) * innerRadius,
        cy + Math.sin(rot) * innerRadius,
      );
      rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fill();
  }

  function drawStripesPattern(ctx, w, h, color1, color2) {
    const stripeWidth = 20;
    ctx.fillStyle = color2;
    ctx.fillRect(0, 0, w, h);
    ctx.fillStyle = color1;
    for (let i = -h; i < w + h; i += stripeWidth * 2) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i + stripeWidth, 0);
      ctx.lineTo(i + stripeWidth + h, h);
      ctx.lineTo(i + h, h);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawCheckerboardPattern(ctx, w, h, color1, color2) {
    const size = 25;
    for (let y = 0; y < h; y += size) {
      for (let x = 0; x < w; x += size) {
        ctx.fillStyle = (x / size + y / size) % 2 === 0 ? color1 : color2;
        ctx.fillRect(x, y, size, size);
      }
    }
  }

  const getFilterStyles = (filterId) => {
    const filterMap = {
      none: {},
      grayscale: { saturation: -1 },
      sepia: { saturation: -0.5, red: 50, green: 20, blue: -20 },
      vintage: { saturation: -0.3, brightness: -0.1, contrast: -0.1 },
      warm: { red: 30, green: 10, blue: -20 },
      cool: { red: -20, green: 0, blue: 30 },
      bright: { brightness: 0.2, contrast: 0.1 },
      noir: { saturation: -1, contrast: 0.2 },
    };
    return filterMap[filterId] || {};
  };

  const handleDownload = useCallback(() => {
    if (!stageRef.current) return;

    // Deselect before download
    if (onSelectElement) onSelectElement(null);

    setTimeout(() => {
      const uri = stageRef.current.toDataURL({ pixelRatio: 2 });
      const link = document.createElement("a");
      link.download = `photobooth-${Date.now()}.png`;
      link.href = uri;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (onDownload) onDownload(uri);
    }, 100);
  }, [onDownload, onSelectElement]);

  const getBackgroundProps = () => {
    if (background.type === "solid") {
      return { fill: background.color };
    }
    if (background.type === "gradient" && background.colors) {
      return {
        fillLinearGradientStartPoint: { x: 0, y: 0 },
        fillLinearGradientEndPoint: { x: canvasWidth, y: canvasHeight },
        fillLinearGradientColorStops: [
          0,
          background.colors[0],
          1,
          background.colors[1],
        ],
      };
    }
    return { fill: "#ffffff" };
  };

  // Handle click on empty area to deselect
  const handleStageClick = (e) => {
    if (e.target === e.target.getStage()) {
      if (onSelectElement) onSelectElement(null);
    }
  };

  // Update sticker
  const handleStickerChange = (updatedSticker) => {
    if (onStickersChange) {
      onStickersChange(
        stickers.map((s) => (s.id === updatedSticker.id ? updatedSticker : s)),
      );
    }
  };

  // Update text
  const handleTextChange = (updatedText) => {
    if (onTextsChange) {
      onTextsChange(
        texts.map((t) => (t.id === updatedText.id ? updatedText : t)),
      );
    }
  };

  return (
    <div className="space-y-4">
      <div
        ref={containerRef}
        className="rounded-lg overflow-hidden shadow-lg mx-auto"
        style={{ width: canvasWidth }}
      >
        <Stage
          ref={stageRef}
          width={canvasWidth}
          height={canvasHeight}
          onClick={handleStageClick}
          onTap={handleStageClick}
        >
          <Layer>
            {/* Background */}
            {background.type === "pattern" && patternCanvas ? (
              <KonvaImage
                image={patternCanvas}
                x={0}
                y={0}
                width={canvasWidth}
                height={canvasHeight}
              />
            ) : background.type === "image" && bgImage ? (
              <KonvaImage
                image={bgImage}
                x={0}
                y={0}
                width={canvasWidth}
                height={canvasHeight}
              />
            ) : (
              <Rect
                x={0}
                y={0}
                width={canvasWidth}
                height={canvasHeight}
                {...getBackgroundProps()}
              />
            )}

            {/* Template Background Layer - render BEHIND photos */}
            {templateCanvas && (
              <KonvaImage
                image={templateCanvas}
                x={0}
                y={0}
                width={canvasWidth}
                height={canvasHeight}
              />
            )}
            {templateImage && (
              <KonvaImage
                image={templateImage}
                x={0}
                y={0}
                width={canvasWidth}
                height={canvasHeight}
              />
            )}

            {/* Photo Slots - always show grid with numbers */}
            {Array.from({ length: grid.total }).map((_, index) => {
              const row = Math.floor(index / grid.cols);
              const col = index % grid.cols;
              const x = padding + col * (photoWidth + gap);
              const y = padding + row * (photoHeight + gap);
              const photo = photos[index];
              const hasPhoto = photo && loadedPhotos[index];

              return (
                <Group key={index}>
                  {/* Only show placeholder border when no photo - no fill to show background through */}
                  {!hasPhoto && (
                    <Rect
                      x={x}
                      y={y}
                      width={photoWidth}
                      height={photoHeight}
                      cornerRadius={8}
                      stroke="rgba(255,255,255,0.6)"
                      strokeWidth={2}
                      dash={[8, 4]}
                    />
                  )}

                  {/* Photo or Number placeholder */}
                  {hasPhoto ? (
                    <>
                      <Rect
                        x={x}
                        y={y}
                        width={photoWidth}
                        height={photoHeight}
                        cornerRadius={8}
                        fill="#000"
                      />
                      <KonvaImage
                        image={loadedPhotos[index]}
                        x={x}
                        y={y}
                        width={photoWidth}
                        height={photoHeight}
                        cornerRadius={8}
                        {...getFilterStyles(filter)}
                      />
                    </>
                  ) : (
                    <Text
                      x={x}
                      y={y}
                      width={photoWidth}
                      height={photoHeight}
                      text={String(index + 1)}
                      fontSize={Math.min(photoWidth, photoHeight) * 0.4}
                      fontFamily="Arial"
                      fontStyle="bold"
                      fill="rgba(255,255,255,0.7)"
                      stroke="rgba(0,0,0,0.3)"
                      strokeWidth={1}
                      align="center"
                      verticalAlign="middle"
                    />
                  )}
                </Group>
              );
            })}
            {/* Template Overlay Layer - render AFTER photos */}
            {templateOverlayCanvas && (
              <KonvaImage
                image={templateOverlayCanvas}
                x={0}
                y={0}
                width={canvasWidth}
                height={canvasHeight}
                listening={false}
              />
            )}
            {/* Stickers */}
            {stickers.map((sticker) => (
              <DraggableSticker
                key={sticker.id}
                sticker={sticker}
                isSelected={sticker.id === selectedId}
                onSelect={() => onSelectElement && onSelectElement(sticker.id)}
                onChange={handleStickerChange}
              />
            ))}

            {/* Texts */}
            {texts.map((textObj) => (
              <DraggableText
                key={textObj.id}
                textObj={textObj}
                isSelected={textObj.id === selectedId}
                onSelect={() => onSelectElement && onSelectElement(textObj.id)}
                onChange={handleTextChange}
              />
            ))}
          </Layer>
        </Stage>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2">
        {photos.some((p) => p) && (
          <button
            onClick={handleDownload}
            className="flex-1 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
            Download
          </button>
        )}

        {selectedId && (
          <button
            onClick={() => {
              // Delete selected element
              if (onStickersChange) {
                onStickersChange(stickers.filter((s) => s.id !== selectedId));
              }
              if (onTextsChange) {
                onTextsChange(texts.filter((t) => t.id !== selectedId));
              }
              if (onSelectElement) onSelectElement(null);
            }}
            className="px-4 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors"
          >
            Hapus
          </button>
        )}
      </div>

      {(stickers.length > 0 || texts.length > 0) && (
        <p className="text-xs text-gray-500 text-center">
          Klik sticker/teks untuk memilih, drag untuk memindahkan, resize dari
          sudut
        </p>
      )}
    </div>
  );
}

export default PhotoPreview;
