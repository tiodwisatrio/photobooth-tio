import { useRef } from 'react';

// Built-in templates - these are overlay frames that go on top of photos
// Frame area = 50px padding on all sides
const builtInTemplates = [
  {
    id: 'none',
    name: 'Tanpa Frame',
    type: 'none',
    preview: null
  },
  {
    id: 'classic-strip',
    name: 'Classic Strip',
    type: 'builtin',
    render: (ctx, w, h) => {
      const border = 50;

      // Black frame border
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, w, border); // top
      ctx.fillRect(0, h - border, w, border); // bottom
      ctx.fillRect(0, 0, border, h); // left
      ctx.fillRect(w - border, 0, border, h); // right

      // Gold inner line
      ctx.strokeStyle = '#D4AF37';
      ctx.lineWidth = 3;
      ctx.strokeRect(border - 5, border - 5, w - (border - 5) * 2, h - (border - 5) * 2);

      // Title at bottom
      ctx.fillStyle = '#D4AF37';
      ctx.font = 'bold 24px "Georgia", serif';
      ctx.textAlign = 'center';
      ctx.fillText('PHOTOBOOTH', w / 2, h - 18);

      // Decorative dots
      ctx.fillStyle = '#D4AF37';
      for (let x = 20; x < w - 20; x += 30) {
        ctx.beginPath();
        ctx.arc(x, 25, 3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  },
  {
    id: 'vintage-film',
    name: 'Film Strip',
    type: 'builtin',
    render: (ctx, w, h) => {
      const border = 50;

      // Film strip sides
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, border, h);
      ctx.fillRect(w - border, 0, border, h);

      // Film holes
      ctx.fillStyle = '#ffffff';
      const holeWidth = 20;
      const holeHeight = 14;
      const holeSpacing = 35;

      for (let y = 20; y < h - 20; y += holeSpacing) {
        // Left side holes
        ctx.beginPath();
        ctx.roundRect(15, y, holeWidth, holeHeight, 3);
        ctx.fill();
        // Right side holes
        ctx.beginPath();
        ctx.roundRect(w - 35, y, holeWidth, holeHeight, 3);
        ctx.fill();
      }

      // Top and bottom bars
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(border, 0, w - border * 2, 15);
      ctx.fillRect(border, h - 15, w - border * 2, 15);
    }
  },
  {
    id: 'polaroid',
    name: 'Polaroid',
    type: 'builtin',
    render: (ctx, w, h) => {
      const borderSide = 40;
      const borderTop = 40;
      const borderBottom = 80;

      // White frame
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(0, 0, w, borderTop);
      ctx.fillRect(0, 0, borderSide, h);
      ctx.fillRect(w - borderSide, 0, borderSide, h);
      ctx.fillRect(0, h - borderBottom, w, borderBottom);

      // Subtle shadow effect on inner edge
      ctx.strokeStyle = 'rgba(0,0,0,0.1)';
      ctx.lineWidth = 2;
      ctx.strokeRect(borderSide, borderTop, w - borderSide * 2, h - borderTop - borderBottom);

      // Handwritten text
      ctx.fillStyle = '#555';
      ctx.font = 'italic 22px "Georgia", serif';
      ctx.textAlign = 'center';
      ctx.fillText('memories ♥', w / 2, h - 30);

      // Date
      const today = new Date().toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
      ctx.font = '14px "Arial"';
      ctx.fillStyle = '#888';
      ctx.fillText(today, w / 2, h - 10);
    }
  },
  {
    id: 'newspaper',
    name: 'Newspaper',
    type: 'builtin',
    render: (ctx, w, h) => {
      const headerHeight = 70;
      const footerHeight = 50;

      // Cream/beige background for header & footer
      ctx.fillStyle = '#f5f5dc';
      ctx.fillRect(0, 0, w, headerHeight);
      ctx.fillRect(0, h - footerHeight, w, footerHeight);

      // Side borders
      ctx.fillRect(0, 0, 20, h);
      ctx.fillRect(w - 20, 0, 20, h);

      // Header lines
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, headerHeight - 5);
      ctx.lineTo(w, headerHeight - 5);
      ctx.stroke();
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, headerHeight);
      ctx.lineTo(w, headerHeight);
      ctx.stroke();

      // Newspaper title
      ctx.fillStyle = '#000';
      ctx.font = 'bold 32px "Times New Roman", serif';
      ctx.textAlign = 'center';
      ctx.fillText('DAILY NEWS', w / 2, 45);

      // Date & edition
      ctx.font = '12px "Times New Roman", serif';
      const today = new Date().toLocaleDateString('id-ID', {
        weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
      });
      ctx.fillText(today + ' • SPECIAL EDITION', w / 2, 62);

      // Footer line
      ctx.strokeStyle = '#000';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, h - footerHeight);
      ctx.lineTo(w, h - footerHeight);
      ctx.stroke();

      // Footer text
      ctx.fillStyle = '#000';
      ctx.font = 'bold 16px "Times New Roman", serif';
      ctx.fillText('BREAKING: Amazing Moments Captured!', w / 2, h - 20);
    }
  },
  {
    id: 'retro-tv',
    name: 'Retro TV',
    type: 'builtin',
    render: (ctx, w, h) => {
      const border = 50;

      // Wood frame
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, '#8B5A2B');
      gradient.addColorStop(0.5, '#A0522D');
      gradient.addColorStop(1, '#8B4513');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, border + 10);
      ctx.fillRect(0, h - border - 20, w, border + 20);
      ctx.fillRect(0, 0, border, h);
      ctx.fillRect(w - border, 0, border, h);

      // Wood grain lines
      ctx.strokeStyle = 'rgba(0,0,0,0.2)';
      ctx.lineWidth = 1;
      for (let i = 0; i < h; i += 6) {
        ctx.beginPath();
        ctx.moveTo(0, i);
        ctx.lineTo(border - 5, i);
        ctx.moveTo(w - border + 5, i);
        ctx.lineTo(w, i);
        ctx.stroke();
      }

      // TV screen border (rounded look)
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 4;
      ctx.strokeRect(border - 2, border + 8, w - border * 2 + 4, h - border * 2 - 26);

      // Control panel on right
      ctx.fillStyle = '#2a2a2a';
      ctx.fillRect(w - border + 5, border + 20, 35, h - border * 2 - 50);

      // Knobs
      ctx.fillStyle = '#444';
      ctx.beginPath();
      ctx.arc(w - border + 22, border + 60, 12, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(w - border + 22, border + 100, 12, 0, Math.PI * 2);
      ctx.fill();

      // Channel display
      ctx.fillStyle = '#00ff00';
      ctx.font = 'bold 14px monospace';
      ctx.textAlign = 'center';
      ctx.fillText('CH', w - border + 22, h - border - 40);
      ctx.fillText('01', w - border + 22, h - border - 25);

      // Antenna
      ctx.strokeStyle = '#555';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(w / 2 - 60, border + 10);
      ctx.lineTo(w / 2 - 100, 0);
      ctx.moveTo(w / 2 + 60, border + 10);
      ctx.lineTo(w / 2 + 100, 0);
      ctx.stroke();

      // Antenna tips
      ctx.fillStyle = '#333';
      ctx.beginPath();
      ctx.arc(w / 2 - 100, 5, 5, 0, Math.PI * 2);
      ctx.arc(w / 2 + 100, 5, 5, 0, Math.PI * 2);
      ctx.fill();
    }
  },
  {
    id: 'cute-hearts',
    name: 'Cute Hearts',
    type: 'builtin',
    render: (ctx, w, h) => {
      const border = 50;

      // Pink frame
      ctx.fillStyle = '#ffb6c1';
      ctx.fillRect(0, 0, w, border);
      ctx.fillRect(0, h - border, w, border);
      ctx.fillRect(0, 0, border, h);
      ctx.fillRect(w - border, 0, border, h);

      // Draw hearts function
      const drawHeart = (x, y, size, color) => {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(x, y + size / 4);
        ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + size / 4);
        ctx.bezierCurveTo(x - size / 2, y + size / 2, x, y + size * 0.75, x, y + size);
        ctx.bezierCurveTo(x, y + size * 0.75, x + size / 2, y + size / 2, x + size / 2, y + size / 4);
        ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size / 4);
        ctx.fill();
      };

      // Corner hearts (bigger)
      drawHeart(25, 10, 25, '#ff69b4');
      drawHeart(w - 25, 10, 25, '#ff69b4');
      drawHeart(25, h - 40, 25, '#ff69b4');
      drawHeart(w - 25, h - 40, 25, '#ff69b4');

      // Side hearts
      for (let y = border + 20; y < h - border - 20; y += 40) {
        drawHeart(25, y, 18, '#ff1493');
        drawHeart(w - 25, y, 18, '#ff1493');
      }

      // Top and bottom hearts
      for (let x = border + 30; x < w - border - 10; x += 40) {
        drawHeart(x, 12, 18, '#ff1493');
        drawHeart(x, h - 38, 18, '#ff1493');
      }

      // Text
      ctx.fillStyle = '#ff1493';
      ctx.font = 'bold 16px "Comic Sans MS", cursive';
      ctx.textAlign = 'center';
      ctx.fillText('♥ LOVE ♥', w / 2, h - 15);
    }
  },
  {
    id: 'party',
    name: 'Party',
    type: 'builtin',
    render: (ctx, w, h) => {
      const border = 50;
      const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#95e1d3', '#f38181', '#aa96da', '#fcbad3'];

      // Colorful striped border
      const stripeWidth = 20;
      for (let i = 0; i < w + h; i += stripeWidth) {
        ctx.fillStyle = colors[Math.floor(i / stripeWidth) % colors.length];

        // Top border
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, 0, w, border);
        ctx.clip();
        ctx.fillRect(i - border, 0, stripeWidth / 2, border * 2);
        ctx.restore();

        // Bottom border
        ctx.save();
        ctx.beginPath();
        ctx.rect(0, h - border, w, border);
        ctx.clip();
        ctx.fillRect(i - border, h - border - 20, stripeWidth / 2, border * 2);
        ctx.restore();
      }

      // Side borders solid
      ctx.fillStyle = '#ffe66d';
      ctx.fillRect(0, border, border, h - border * 2);
      ctx.fillRect(w - border, border, border, h - border * 2);

      // Confetti
      for (let i = 0; i < 30; i++) {
        ctx.fillStyle = colors[Math.floor(Math.random() * colors.length)];
        const x = Math.random() * border * 0.8 + 5;
        const y = border + Math.random() * (h - border * 2);
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(Math.random() * Math.PI);
        ctx.fillRect(-4, -2, 8, 4);
        ctx.restore();

        // Right side
        ctx.save();
        ctx.translate(w - x, y);
        ctx.rotate(Math.random() * Math.PI);
        ctx.fillRect(-4, -2, 8, 4);
        ctx.restore();
      }

      // Party text
      ctx.font = 'bold 22px Arial';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#ff6b6b';
      ctx.fillText('🎉 PARTY TIME! 🎊', w / 2, h - 18);

      // Stars on top
      ctx.font = '20px Arial';
      ctx.fillText('⭐ ✨ ⭐ ✨ ⭐', w / 2, 35);
    }
  },
  {
    id: 'elegant-gold',
    name: 'Elegant Gold',
    type: 'builtin',
    render: (ctx, w, h) => {
      const border = 50;

      // Gold gradient border
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, '#D4AF37');
      gradient.addColorStop(0.3, '#FFD700');
      gradient.addColorStop(0.5, '#D4AF37');
      gradient.addColorStop(0.7, '#FFD700');
      gradient.addColorStop(1, '#D4AF37');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, border);
      ctx.fillRect(0, h - border, w, border);
      ctx.fillRect(0, 0, border, h);
      ctx.fillRect(w - border, 0, border, h);

      // Inner dark line
      ctx.strokeStyle = '#8B7355';
      ctx.lineWidth = 3;
      ctx.strokeRect(border - 3, border - 3, w - (border - 3) * 2, h - (border - 3) * 2);

      // Decorative corner swirls
      const drawCornerOrnament = (x, y, flipX, flipY) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(flipX ? -1 : 1, flipY ? -1 : 1);

        ctx.strokeStyle = '#8B6914';
        ctx.lineWidth = 3;

        // Main curl
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(15, 5, 20, 20);
        ctx.quadraticCurveTo(25, 35, 15, 40);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(5, 15, 20, 20);
        ctx.quadraticCurveTo(35, 25, 40, 15);
        ctx.stroke();

        // Small decorative dot
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(20, 20, 4, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      };

      drawCornerOrnament(10, 10, false, false);
      drawCornerOrnament(w - 10, 10, true, false);
      drawCornerOrnament(10, h - 10, false, true);
      drawCornerOrnament(w - 10, h - 10, true, true);

      // Center bottom text
      ctx.fillStyle = '#8B6914';
      ctx.font = 'italic 18px "Georgia", serif';
      ctx.textAlign = 'center';
      ctx.fillText('✦ Premium ✦', w / 2, h - 18);
    }
  },
  {
    id: 'floral',
    name: 'Floral',
    type: 'builtin',
    render: (ctx, w, h) => {
      const border = 50;

      // Soft pink/cream background
      ctx.fillStyle = '#fff5f5';
      ctx.fillRect(0, 0, w, border);
      ctx.fillRect(0, h - border, w, border);
      ctx.fillRect(0, 0, border, h);
      ctx.fillRect(w - border, 0, border, h);

      // Draw flower function
      const drawFlower = (x, y, size, petalColor, centerColor) => {
        // Petals
        ctx.fillStyle = petalColor;
        for (let i = 0; i < 5; i++) {
          ctx.beginPath();
          const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
          const px = x + Math.cos(angle) * size * 0.5;
          const py = y + Math.sin(angle) * size * 0.5;
          ctx.ellipse(px, py, size * 0.4, size * 0.25, angle, 0, Math.PI * 2);
          ctx.fill();
        }
        // Center
        ctx.fillStyle = centerColor;
        ctx.beginPath();
        ctx.arc(x, y, size * 0.2, 0, Math.PI * 2);
        ctx.fill();
      };

      // Corner flowers
      drawFlower(25, 25, 30, '#ffb6c1', '#ffeb3b');
      drawFlower(w - 25, 25, 30, '#ffb6c1', '#ffeb3b');
      drawFlower(25, h - 25, 30, '#ffb6c1', '#ffeb3b');
      drawFlower(w - 25, h - 25, 30, '#ffb6c1', '#ffeb3b');

      // Small flowers along edges
      for (let x = border + 20; x < w - border; x += 50) {
        drawFlower(x, 20, 18, '#ffc0cb', '#fff59d');
        drawFlower(x, h - 20, 18, '#ffc0cb', '#fff59d');
      }

      // Leaves
      ctx.fillStyle = '#90EE90';
      const drawLeaf = (x, y, angle) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.beginPath();
        ctx.ellipse(0, 0, 12, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      };

      drawLeaf(15, h / 2, Math.PI / 4);
      drawLeaf(w - 15, h / 2, -Math.PI / 4);
    }
  }
];

function TemplateSelector({ selectedTemplate, onTemplateChange, customTemplates = [], onAddCustomTemplate }) {
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const newTemplate = {
          id: `custom-${Date.now()}`,
          name: file.name.split('.')[0],
          type: 'image',
          imageUrl: event.target.result,
          width: img.width,
          height: img.height
        };
        if (onAddCustomTemplate) {
          onAddCustomTemplate(newTemplate);
        }
        onTemplateChange(newTemplate);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const allTemplates = [...builtInTemplates, ...customTemplates];

  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-700">Template / Frame</h3>
      <div className="flex flex-wrap gap-2">
        {allTemplates.map((template) => (
          <button
            key={template.id}
            onClick={() => onTemplateChange(template)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedTemplate.id === template.id
                ? 'bg-amber-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {template.name}
          </button>
        ))}

        {/* Upload Button */}
        <button
          onClick={() => fileInputRef.current?.click()}
          className="px-3 py-2 rounded-lg text-sm font-medium border-2 border-dashed border-gray-300 text-gray-500 hover:border-amber-400 hover:text-amber-500 transition-all"
          title="Upload template PNG (transparan)"
        >
          + Upload
        </button>
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png"
          onChange={handleFileUpload}
          className="hidden"
        />
      </div>
      <p className="text-xs text-gray-400">Upload PNG transparan untuk template custom</p>
    </div>
  );
}

export default TemplateSelector;
export { builtInTemplates };
