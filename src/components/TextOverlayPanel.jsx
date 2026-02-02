import { useState } from 'react';

const fontOptions = [
  { id: 'arial', name: 'Arial', family: 'Arial, sans-serif' },
  { id: 'comic', name: 'Comic', family: '"Comic Sans MS", cursive' },
  { id: 'georgia', name: 'Georgia', family: 'Georgia, serif' },
  { id: 'impact', name: 'Impact', family: 'Impact, sans-serif' },
  { id: 'courier', name: 'Courier', family: '"Courier New", monospace' },
];

const colorOptions = [
  '#ffffff', '#000000', '#ff0000', '#ff69b4', '#ff1493',
  '#ffd700', '#00ff00', '#00bfff', '#8b5cf6', '#f97316'
];

function TextOverlayPanel({ onAddText }) {
  const [text, setText] = useState('');
  const [font, setFont] = useState(fontOptions[0]);
  const [color, setColor] = useState('#ffffff');
  const [fontSize, setFontSize] = useState(32);
  const [hasStroke, setHasStroke] = useState(true);

  const handleAddText = () => {
    if (!text.trim()) return;

    onAddText({
      text: text.trim(),
      fontFamily: font.family,
      fontSize,
      fill: color,
      stroke: hasStroke ? '#000000' : undefined,
      strokeWidth: hasStroke ? 2 : 0,
    });

    setText('');
  };

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Tambah Teks</h3>

      {/* Text Input */}
      <div className="flex gap-2">
        <input
          type="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Ketik teks di sini..."
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-400"
          onKeyDown={(e) => e.key === 'Enter' && handleAddText()}
        />
        <button
          onClick={handleAddText}
          disabled={!text.trim()}
          className="px-4 py-2 bg-purple-600 text-white rounded-lg text-sm font-medium hover:bg-purple-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
        >
          Tambah
        </button>
      </div>

      {/* Font Selection */}
      <div className="space-y-1">
        <span className="text-xs text-gray-500">Font</span>
        <div className="flex flex-wrap gap-1">
          {fontOptions.map((f) => (
            <button
              key={f.id}
              onClick={() => setFont(f)}
              className={`px-2 py-1 rounded text-xs transition-all ${
                font.id === f.id
                  ? 'bg-purple-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              style={{ fontFamily: f.family }}
            >
              {f.name}
            </button>
          ))}
        </div>
      </div>

      {/* Font Size */}
      <div className="space-y-1">
        <span className="text-xs text-gray-500">Ukuran: {fontSize}px</span>
        <input
          type="range"
          min="16"
          max="72"
          value={fontSize}
          onChange={(e) => setFontSize(Number(e.target.value))}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-purple-600"
        />
      </div>

      {/* Color Selection */}
      <div className="space-y-1">
        <span className="text-xs text-gray-500">Warna</span>
        <div className="flex flex-wrap gap-1">
          {colorOptions.map((c) => (
            <button
              key={c}
              onClick={() => setColor(c)}
              className={`w-7 h-7 rounded-full border-2 transition-all ${
                color === c ? 'border-purple-600 ring-2 ring-purple-300' : 'border-gray-300'
              }`}
              style={{ backgroundColor: c }}
            />
          ))}
          <input
            type="color"
            value={color}
            onChange={(e) => setColor(e.target.value)}
            className="w-7 h-7 rounded cursor-pointer"
            title="Custom color"
          />
        </div>
      </div>

      {/* Stroke Toggle */}
      <label className="flex items-center gap-2 cursor-pointer">
        <input
          type="checkbox"
          checked={hasStroke}
          onChange={(e) => setHasStroke(e.target.checked)}
          className="w-4 h-4 accent-purple-600"
        />
        <span className="text-xs text-gray-600">Outline hitam (lebih mudah dibaca)</span>
      </label>

      {/* Preview */}
      {text && (
        <div className="p-3 bg-gray-800 rounded-lg text-center">
          <span
            style={{
              fontFamily: font.family,
              fontSize: `${Math.min(fontSize, 24)}px`,
              color: color,
              textShadow: hasStroke ? '1px 1px 2px #000, -1px -1px 2px #000' : 'none',
            }}
          >
            {text}
          </span>
        </div>
      )}

      <p className="text-xs text-gray-400">Drag teks di preview untuk memindahkan</p>
    </div>
  );
}

export default TextOverlayPanel;
