import { useRef } from 'react';

const backgrounds = [
  // Solid Colors
  { id: 'white', name: 'Putih', type: 'solid', color: '#ffffff' },
  { id: 'black', name: 'Hitam', type: 'solid', color: '#000000' },
  { id: 'pink', name: 'Pink', type: 'solid', color: '#fce7f3' },
  { id: 'blue', name: 'Biru', type: 'solid', color: '#dbeafe' },
  { id: 'green', name: 'Hijau', type: 'solid', color: '#dcfce7' },
  { id: 'yellow', name: 'Kuning', type: 'solid', color: '#fef9c3' },
  { id: 'purple', name: 'Ungu', type: 'solid', color: '#f3e8ff' },

  // Gradients
  { id: 'gradient1', name: 'Gradient Ungu', type: 'gradient', gradient: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)', colors: ['#667eea', '#764ba2'] },
  { id: 'gradient2', name: 'Gradient Pink', type: 'gradient', gradient: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)', colors: ['#f093fb', '#f5576c'] },
  { id: 'gradient3', name: 'Gradient Biru', type: 'gradient', gradient: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)', colors: ['#4facfe', '#00f2fe'] },
  { id: 'gradient4', name: 'Sunset', type: 'gradient', gradient: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)', colors: ['#fa709a', '#fee140'] },
  { id: 'gradient5', name: 'Ocean', type: 'gradient', gradient: 'linear-gradient(135deg, #0093E9 0%, #80D0C7 100%)', colors: ['#0093E9', '#80D0C7'] },

  // Patterns
  {
    id: 'leopard',
    name: 'Macan Tutul',
    type: 'pattern',
    patternType: 'leopard',
    baseColor: '#f5deb3',
    spotColor: '#8B4513'
  },
  {
    id: 'zebra',
    name: 'Zebra',
    type: 'pattern',
    patternType: 'zebra',
    baseColor: '#ffffff',
    stripeColor: '#000000'
  },
  {
    id: 'tiger',
    name: 'Harimau',
    type: 'pattern',
    patternType: 'tiger',
    baseColor: '#FFA500',
    stripeColor: '#000000'
  },
  {
    id: 'cow',
    name: 'Sapi',
    type: 'pattern',
    patternType: 'cow',
    baseColor: '#ffffff',
    spotColor: '#000000'
  },
  {
    id: 'polkadot',
    name: 'Polkadot',
    type: 'pattern',
    patternType: 'polkadot',
    baseColor: '#fce7f3',
    dotColor: '#ec4899'
  },
  {
    id: 'hearts',
    name: 'Love',
    type: 'pattern',
    patternType: 'hearts',
    baseColor: '#fff0f3',
    heartColor: '#e11d48'
  },
  {
    id: 'stars',
    name: 'Bintang',
    type: 'pattern',
    patternType: 'stars',
    baseColor: '#1e1b4b',
    starColor: '#fbbf24'
  },
  {
    id: 'stripes',
    name: 'Garis',
    type: 'pattern',
    patternType: 'stripes',
    color1: '#3b82f6',
    color2: '#ffffff'
  },
  {
    id: 'checkerboard',
    name: 'Kotak-kotak',
    type: 'pattern',
    patternType: 'checkerboard',
    color1: '#000000',
    color2: '#ffffff'
  },
];

// Generate CSS for pattern preview
function getPatternCSS(bg) {
  if (bg.type === 'solid') {
    return { background: bg.color };
  }

  if (bg.type === 'gradient') {
    return { background: bg.gradient };
  }

  if (bg.type === 'image') {
    return {
      backgroundImage: `url(${bg.imageUrl})`,
      backgroundSize: 'cover',
      backgroundPosition: 'center'
    };
  }

  // Pattern types
  switch (bg.patternType) {
    case 'leopard':
      return {
        backgroundColor: bg.baseColor,
        backgroundImage: `
          radial-gradient(ellipse 12px 8px at 10px 10px, ${bg.spotColor} 50%, transparent 55%),
          radial-gradient(ellipse 8px 12px at 30px 25px, ${bg.spotColor} 50%, transparent 55%),
          radial-gradient(ellipse 10px 7px at 50px 15px, ${bg.spotColor} 50%, transparent 55%),
          radial-gradient(ellipse 7px 10px at 15px 35px, ${bg.spotColor} 50%, transparent 55%),
          radial-gradient(ellipse 9px 6px at 40px 40px, ${bg.spotColor} 50%, transparent 55%)
        `,
        backgroundSize: '60px 50px'
      };
    case 'zebra':
      return {
        backgroundColor: bg.baseColor,
        backgroundImage: `repeating-linear-gradient(
          90deg,
          ${bg.stripeColor} 0px,
          ${bg.stripeColor} 8px,
          transparent 8px,
          transparent 16px
        )`,
        backgroundSize: '16px 100%'
      };
    case 'tiger':
      return {
        backgroundColor: bg.baseColor,
        backgroundImage: `
          repeating-linear-gradient(
            100deg,
            transparent 0px,
            transparent 15px,
            ${bg.stripeColor} 15px,
            ${bg.stripeColor} 20px,
            transparent 20px,
            transparent 35px
          )
        `,
        backgroundSize: '40px 100%'
      };
    case 'cow':
      return {
        backgroundColor: bg.baseColor,
        backgroundImage: `
          radial-gradient(ellipse 30px 25px at 20px 20px, ${bg.spotColor} 60%, transparent 65%),
          radial-gradient(ellipse 20px 30px at 60px 50px, ${bg.spotColor} 60%, transparent 65%),
          radial-gradient(ellipse 25px 20px at 40px 80px, ${bg.spotColor} 60%, transparent 65%)
        `,
        backgroundSize: '80px 100px'
      };
    case 'polkadot':
      return {
        backgroundColor: bg.baseColor,
        backgroundImage: `radial-gradient(circle 8px, ${bg.dotColor} 100%, transparent 100%)`,
        backgroundSize: '30px 30px',
        backgroundPosition: '0 0, 15px 15px'
      };
    case 'hearts':
      return {
        backgroundColor: bg.baseColor,
        backgroundImage: `
          radial-gradient(circle at 50% 40%, ${bg.heartColor} 5px, transparent 5px),
          radial-gradient(circle at 60% 40%, ${bg.heartColor} 5px, transparent 5px),
          linear-gradient(45deg, transparent 46%, ${bg.heartColor} 46%, ${bg.heartColor} 54%, transparent 54%),
          linear-gradient(-45deg, transparent 46%, ${bg.heartColor} 46%, ${bg.heartColor} 54%, transparent 54%)
        `,
        backgroundSize: '30px 30px'
      };
    case 'stars':
      return {
        backgroundColor: bg.baseColor,
        backgroundImage: `
          radial-gradient(circle 2px, ${bg.starColor} 100%, transparent 100%),
          radial-gradient(circle 1px, ${bg.starColor} 100%, transparent 100%),
          radial-gradient(circle 1.5px, ${bg.starColor} 100%, transparent 100%)
        `,
        backgroundSize: '50px 50px, 30px 30px, 40px 40px',
        backgroundPosition: '0 0, 15px 20px, 35px 10px'
      };
    case 'stripes':
      return {
        backgroundImage: `repeating-linear-gradient(
          45deg,
          ${bg.color1} 0px,
          ${bg.color1} 10px,
          ${bg.color2} 10px,
          ${bg.color2} 20px
        )`
      };
    case 'checkerboard':
      return {
        backgroundColor: bg.color1,
        backgroundImage: `
          linear-gradient(45deg, ${bg.color2} 25%, transparent 25%),
          linear-gradient(-45deg, ${bg.color2} 25%, transparent 25%),
          linear-gradient(45deg, transparent 75%, ${bg.color2} 75%),
          linear-gradient(-45deg, transparent 75%, ${bg.color2} 75%)
        `,
        backgroundSize: '20px 20px',
        backgroundPosition: '0 0, 0 10px, 10px -10px, -10px 0px'
      };
    default:
      return { background: '#ffffff' };
  }
}

function BackgroundSelector({ selectedBackground, onBackgroundChange, customBackgrounds = [], onAddCustomBackground }) {
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const newBg = {
        id: `custom-${Date.now()}`,
        name: file.name.split('.')[0],
        type: 'image',
        imageUrl: event.target.result
      };
      if (onAddCustomBackground) {
        onAddCustomBackground(newBg);
      }
      onBackgroundChange(newBg);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const allBackgrounds = [...backgrounds, ...customBackgrounds];

  // Group backgrounds by type
  const solidBgs = allBackgrounds.filter(bg => bg.type === 'solid');
  const gradientBgs = allBackgrounds.filter(bg => bg.type === 'gradient');
  const patternBgs = allBackgrounds.filter(bg => bg.type === 'pattern');
  const imageBgs = allBackgrounds.filter(bg => bg.type === 'image');

  const renderButton = (bg) => (
    <button
      key={bg.id}
      onClick={() => onBackgroundChange(bg)}
      className={`w-10 h-10 rounded-lg border-2 transition-all ${
        selectedBackground.id === bg.id
          ? 'border-purple-600 ring-2 ring-purple-300'
          : 'border-gray-300 hover:border-gray-400'
      }`}
      style={getPatternCSS(bg)}
      title={bg.name}
    />
  );

  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Background</h3>

      {/* Solid Colors */}
      <div className="space-y-1">
        <span className="text-xs text-gray-500">Warna</span>
        <div className="flex flex-wrap gap-2">
          {solidBgs.map(renderButton)}
        </div>
      </div>

      {/* Gradients */}
      <div className="space-y-1">
        <span className="text-xs text-gray-500">Gradient</span>
        <div className="flex flex-wrap gap-2">
          {gradientBgs.map(renderButton)}
        </div>
      </div>

      {/* Patterns */}
      <div className="space-y-1">
        <span className="text-xs text-gray-500">Corak</span>
        <div className="flex flex-wrap gap-2">
          {patternBgs.map(renderButton)}
        </div>
      </div>

      {/* Custom Images */}
      <div className="space-y-1">
        <span className="text-xs text-gray-500">Custom</span>
        <div className="flex flex-wrap gap-2">
          {imageBgs.map(renderButton)}

          {/* Upload Button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="w-10 h-10 rounded-lg border-2 border-dashed border-gray-300 hover:border-purple-400 transition-all flex items-center justify-center text-gray-400 hover:text-purple-500"
            title="Upload gambar"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z" clipRule="evenodd" />
            </svg>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      </div>
    </div>
  );
}

export default BackgroundSelector;
export { backgrounds, getPatternCSS };
