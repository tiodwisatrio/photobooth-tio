import { useRef } from 'react';

// Eye-catching frame collection
// IMPORTANT: Each frame has TWO render functions:
// - renderBackground: fills the ENTIRE canvas (rendered BEFORE photos)
// - renderOverlay: draws decorations on border ONLY (rendered AFTER photos)
const frames = [
  {
    id: 'none',
    name: 'Tanpa Frame',
    type: 'none',
    preview: 'bg-gray-100',
    category: 'basic'
  },

  // ========== ELEGANT COLLECTION ==========
  {
    id: 'luxury-gold',
    name: 'Luxury Gold',
    type: 'builtin',
    category: 'elegant',
    preview: 'bg-gradient-to-br from-yellow-300 to-yellow-600',
    renderBackground: (ctx, w, h) => {
      // Fill entire canvas with base gold color
      ctx.fillStyle = '#D4AF37';
      ctx.fillRect(0, 0, w, h);
    },
    renderOverlay: (ctx, w, h) => {
      const border = 50;

      // Gold metallic gradient for border
      const goldGradient = ctx.createLinearGradient(0, 0, w, h);
      goldGradient.addColorStop(0, '#BF953F');
      goldGradient.addColorStop(0.25, '#FCF6BA');
      goldGradient.addColorStop(0.5, '#B38728');
      goldGradient.addColorStop(0.75, '#FBF5B7');
      goldGradient.addColorStop(1, '#AA771C');

      ctx.fillStyle = goldGradient;
      ctx.fillRect(0, 0, w, border);
      ctx.fillRect(0, h - border, w, border);
      ctx.fillRect(0, 0, border, h);
      ctx.fillRect(w - border, 0, border, h);

      // Inner shadow
      ctx.strokeStyle = 'rgba(0,0,0,0.3)';
      ctx.lineWidth = 4;
      ctx.strokeRect(border, border, w - border * 2, h - border * 2);

      // Decorative corners
      const drawCorner = (x, y, rot) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(rot);
        ctx.fillStyle = '#8B6914';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(30, 0);
        ctx.lineTo(30, 5);
        ctx.lineTo(5, 5);
        ctx.lineTo(5, 30);
        ctx.lineTo(0, 30);
        ctx.closePath();
        ctx.fill();

        ctx.fillStyle = '#FCF6BA';
        ctx.beginPath();
        ctx.moveTo(12, 6);
        ctx.lineTo(18, 12);
        ctx.lineTo(12, 18);
        ctx.lineTo(6, 12);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      drawCorner(5, 5, 0);
      drawCorner(w - 5, 5, Math.PI / 2);
      drawCorner(w - 5, h - 5, Math.PI);
      drawCorner(5, h - 5, -Math.PI / 2);
    }
  },
  {
    id: 'rose-gold',
    name: 'Rose Gold',
    type: 'builtin',
    category: 'elegant',
    preview: 'bg-gradient-to-br from-pink-200 to-rose-400',
    renderBackground: (ctx, w, h) => {
      ctx.fillStyle = '#E8B4B8';
      ctx.fillRect(0, 0, w, h);
    },
    renderOverlay: (ctx, w, h) => {
      const border = 50;

      // Rose gold gradient for border
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, '#E8B4B8');
      gradient.addColorStop(0.3, '#ECC5C7');
      gradient.addColorStop(0.5, '#D4A5A5');
      gradient.addColorStop(0.7, '#ECC5C7');
      gradient.addColorStop(1, '#B76E79');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, border);
      ctx.fillRect(0, h - border, w, border);
      ctx.fillRect(0, 0, border, h);
      ctx.fillRect(w - border, 0, border, h);

      ctx.strokeStyle = '#8B5A5A';
      ctx.lineWidth = 2;
      ctx.strokeRect(border - 3, border - 3, w - (border - 3) * 2, h - (border - 3) * 2);

      // Floral corners
      const drawFloral = (cx, cy) => {
        ctx.fillStyle = '#fff';
        for (let i = 0; i < 6; i++) {
          const angle = (i * Math.PI * 2) / 6;
          ctx.beginPath();
          ctx.ellipse(
            cx + Math.cos(angle) * 10,
            cy + Math.sin(angle) * 10,
            6, 4, angle, 0, Math.PI * 2
          );
          ctx.fill();
        }
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(cx, cy, 5, 0, Math.PI * 2);
        ctx.fill();
      };

      drawFloral(25, 25);
      drawFloral(w - 25, 25);
      drawFloral(25, h - 25);
      drawFloral(w - 25, h - 25);
    }
  },
  {
    id: 'silver-minimal',
    name: 'Silver Minimal',
    type: 'builtin',
    category: 'elegant',
    preview: 'bg-gradient-to-br from-gray-200 to-gray-400',
    renderBackground: (ctx, w, h) => {
      ctx.fillStyle = '#C0C0C0';
      ctx.fillRect(0, 0, w, h);
    },
    renderOverlay: (ctx, w, h) => {
      const border = 45;

      // Silver gradient for border
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, '#C0C0C0');
      gradient.addColorStop(0.3, '#E8E8E8');
      gradient.addColorStop(0.5, '#A8A8A8');
      gradient.addColorStop(0.7, '#E8E8E8');
      gradient.addColorStop(1, '#808080');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, border);
      ctx.fillRect(0, h - border, w, border);
      ctx.fillRect(0, 0, border, h);
      ctx.fillRect(w - border, 0, border, h);

      ctx.strokeStyle = '#666';
      ctx.lineWidth = 1;
      ctx.strokeRect(border - 2, border - 2, w - (border - 2) * 2, h - (border - 2) * 2);
    }
  },

  // ========== CUTE COLLECTION ==========
  {
    id: 'kawaii-pink',
    name: 'Kawaii Pink',
    type: 'builtin',
    category: 'cute',
    preview: 'bg-gradient-to-br from-pink-300 to-pink-500',
    renderBackground: (ctx, w, h) => {
      ctx.fillStyle = '#FF69B4';
      ctx.fillRect(0, 0, w, h);
    },
    renderOverlay: (ctx, w, h) => {
      const border = 50;

      // Polka dots on border
      ctx.fillStyle = '#FFB6C1';
      for (let i = 0; i < 20; i++) {
        const x = Math.random() * border;
        const y = border + Math.random() * (h - border * 2);
        ctx.beginPath();
        ctx.arc(x, y, 4, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w - x, y, 4, 0, Math.PI * 2);
        ctx.fill();
      }

      // Hearts
      const drawHeart = (x, y, size) => {
        ctx.fillStyle = '#FF1493';
        ctx.beginPath();
        ctx.moveTo(x, y + size / 4);
        ctx.bezierCurveTo(x, y, x - size / 2, y, x - size / 2, y + size / 4);
        ctx.bezierCurveTo(x - size / 2, y + size / 2, x, y + size * 0.8, x, y + size);
        ctx.bezierCurveTo(x, y + size * 0.8, x + size / 2, y + size / 2, x + size / 2, y + size / 4);
        ctx.bezierCurveTo(x + size / 2, y, x, y, x, y + size / 4);
        ctx.fill();
      };

      drawHeart(25, 10, 25);
      drawHeart(w - 25, 10, 25);
      drawHeart(25, h - 38, 25);
      drawHeart(w - 25, h - 38, 25);
      drawHeart(w / 2, 8, 30);
      drawHeart(w / 2, h - 42, 30);

      ctx.fillStyle = '#FFD700';
      ctx.font = '16px Arial';
      ctx.fillText('✦', 10, h / 2);
      ctx.fillText('✦', w - 22, h / 2);
    }
  },
  {
    id: 'rainbow-dream',
    name: 'Rainbow Dream',
    type: 'builtin',
    category: 'cute',
    preview: 'bg-gradient-to-r from-red-400 via-yellow-400 to-blue-400',
    renderBackground: (ctx, w, h) => {
      const colors = ['#FF6B6B', '#FFE66D', '#4ECDC4', '#45B7D1', '#96CEB4', '#DDA0DD'];
      ctx.fillStyle = colors[0];
      ctx.fillRect(0, 0, w, h);
    },
    renderOverlay: (ctx, w, h) => {
      const border = 50;
      const colors = ['#FF6B6B', '#FFE66D', '#4ECDC4', '#45B7D1', '#96CEB4', '#DDA0DD'];

      // Rainbow stripes on border
      const stripeWidth = border / colors.length;
      colors.forEach((color, i) => {
        ctx.fillStyle = color;
        ctx.fillRect(0, i * stripeWidth, w, stripeWidth);
        ctx.fillRect(0, h - border + i * stripeWidth, w, stripeWidth);
        ctx.fillRect(i * stripeWidth, border, stripeWidth, h - border * 2);
        ctx.fillRect(w - border + i * stripeWidth, border, stripeWidth, h - border * 2);
      });

      ctx.fillStyle = '#fff';
      ctx.font = '20px Arial';
      ctx.fillText('⭐', 12, 35);
      ctx.fillText('⭐', w - 35, 35);
      ctx.fillText('⭐', 12, h - 18);
      ctx.fillText('⭐', w - 35, h - 18);

      ctx.fillStyle = '#fff';
      ctx.font = 'bold 14px Comic Sans MS, cursive';
      ctx.textAlign = 'center';
      ctx.fillText('~ Dream ~', w / 2, h - 18);
    }
  },
  {
    id: 'bunny-love',
    name: 'Bunny Love',
    type: 'builtin',
    category: 'cute',
    preview: 'bg-gradient-to-br from-pink-100 to-purple-200',
    renderBackground: (ctx, w, h) => {
      ctx.fillStyle = '#E6E6FA';
      ctx.fillRect(0, 0, w, h);
    },
    renderOverlay: (ctx, w, h) => {
      // Draw bunny face
      const drawBunny = (x, y, size) => {
        ctx.fillStyle = '#FFB6C1';
        ctx.beginPath();
        ctx.ellipse(x - size * 0.3, y - size * 0.6, size * 0.15, size * 0.4, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(x + size * 0.3, y - size * 0.6, size * 0.15, size * 0.4, 0.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FF69B4';
        ctx.beginPath();
        ctx.ellipse(x - size * 0.3, y - size * 0.55, size * 0.08, size * 0.25, -0.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.ellipse(x + size * 0.3, y - size * 0.55, size * 0.08, size * 0.25, 0.2, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FFB6C1';
        ctx.beginPath();
        ctx.arc(x, y, size * 0.35, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#333';
        ctx.beginPath();
        ctx.arc(x - size * 0.12, y - size * 0.05, size * 0.05, 0, Math.PI * 2);
        ctx.arc(x + size * 0.12, y - size * 0.05, size * 0.05, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#FF69B4';
        ctx.globalAlpha = 0.5;
        ctx.beginPath();
        ctx.ellipse(x - size * 0.2, y + size * 0.08, size * 0.08, size * 0.05, 0, 0, Math.PI * 2);
        ctx.ellipse(x + size * 0.2, y + size * 0.08, size * 0.08, size * 0.05, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;

        ctx.fillStyle = '#FF69B4';
        ctx.beginPath();
        ctx.moveTo(x, y + size * 0.05);
        ctx.lineTo(x - size * 0.04, y + size * 0.12);
        ctx.lineTo(x + size * 0.04, y + size * 0.12);
        ctx.closePath();
        ctx.fill();
      };

      drawBunny(25, 30, 35);
      drawBunny(w - 25, 30, 35);
      drawBunny(25, h - 25, 35);
      drawBunny(w - 25, h - 25, 35);
    }
  },

  // ========== RETRO COLLECTION ==========
  {
    id: 'retro-neon',
    name: 'Retro Neon',
    type: 'builtin',
    category: 'retro',
    preview: 'bg-gradient-to-br from-purple-600 to-pink-600',
    renderBackground: (ctx, w, h) => {
      ctx.fillStyle = '#1a1a2e';
      ctx.fillRect(0, 0, w, h);
    },
    renderOverlay: (ctx, w, h) => {
      const border = 50;

      // Neon glow effect
      const drawNeonLine = (x1, y1, x2, y2, color) => {
        ctx.shadowColor = color;
        ctx.shadowBlur = 15;
        ctx.strokeStyle = color;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
        ctx.shadowBlur = 0;
      };

      drawNeonLine(border - 5, border - 5, w - border + 5, border - 5, '#ff00ff');
      drawNeonLine(border - 5, h - border + 5, w - border + 5, h - border + 5, '#00ffff');
      drawNeonLine(border - 5, border - 5, border - 5, h - border + 5, '#ff00ff');
      drawNeonLine(w - border + 5, border - 5, w - border + 5, h - border + 5, '#00ffff');

      ctx.strokeStyle = 'rgba(255,0,255,0.3)';
      ctx.lineWidth = 1;
      for (let i = 10; i < border - 5; i += 10) {
        ctx.beginPath();
        ctx.moveTo(i, border);
        ctx.lineTo(i, h - border);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(w - i, border);
        ctx.lineTo(w - i, h - border);
        ctx.stroke();
      }

      ctx.shadowColor = '#ff00ff';
      ctx.shadowBlur = 10;
      ctx.fillStyle = '#ff00ff';
      ctx.font = 'bold 16px "Courier New"';
      ctx.textAlign = 'center';
      ctx.fillText('★ RETRO ★', w / 2, h - 18);
      ctx.shadowBlur = 0;
    }
  },
  {
    id: 'vintage-film',
    name: 'Vintage Film',
    type: 'builtin',
    category: 'retro',
    preview: 'bg-gradient-to-br from-gray-800 to-gray-900',
    renderBackground: (ctx, w, h) => {
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, w, h);
    },
    renderOverlay: (ctx, w, h) => {
      const border = 50;

      // Sprocket holes
      ctx.fillStyle = '#f5f5f5';
      const holeWidth = 18;
      const holeHeight = 12;

      for (let y = 25; y < h - 25; y += 28) {
        ctx.beginPath();
        ctx.roundRect(16, y, holeWidth, holeHeight, 2);
        ctx.fill();
        ctx.beginPath();
        ctx.roundRect(w - 34, y, holeWidth, holeHeight, 2);
        ctx.fill();
      }

      // Film grain overlay on border only
      ctx.fillStyle = 'rgba(255,255,255,0.05)';
      for (let i = 0; i < 50; i++) {
        // Left border
        ctx.beginPath();
        ctx.arc(Math.random() * border, Math.random() * h, Math.random() * 2, 0, Math.PI * 2);
        ctx.fill();
        // Right border
        ctx.beginPath();
        ctx.arc(w - Math.random() * border, Math.random() * h, Math.random() * 2, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#ff6600';
      ctx.font = 'bold 12px monospace';
      ctx.textAlign = 'left';
      ctx.fillText('▶ 24', 8, h - 6);
      ctx.textAlign = 'right';
      ctx.fillText('35mm', w - 8, h - 6);
    }
  },
  {
    id: 'polaroid-classic',
    name: 'Polaroid Classic',
    type: 'builtin',
    category: 'retro',
    preview: 'bg-white border-4 border-gray-200',
    renderBackground: (ctx, w, h) => {
      ctx.fillStyle = '#FFFEF5';
      ctx.fillRect(0, 0, w, h);
    },
    renderOverlay: (ctx, w, h) => {
      const borderSide = 40;
      const borderTop = 40;
      const borderBottom = 75;

      // Draw border areas
      ctx.fillStyle = '#FFFEF5';
      ctx.fillRect(0, 0, w, borderTop);
      ctx.fillRect(0, h - borderBottom, w, borderBottom);
      ctx.fillRect(0, 0, borderSide, h);
      ctx.fillRect(w - borderSide, 0, borderSide, h);

      ctx.strokeStyle = 'rgba(0,0,0,0.08)';
      ctx.lineWidth = 1;
      ctx.strokeRect(borderSide - 1, borderTop - 1, w - borderSide * 2 + 2, h - borderTop - borderBottom + 2);

      ctx.fillStyle = '#333';
      ctx.font = 'italic 20px "Georgia", serif';
      ctx.textAlign = 'center';
      ctx.fillText('memories ♡', w / 2, h - 35);

      const date = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
      ctx.font = '12px "Arial"';
      ctx.fillStyle = '#888';
      ctx.fillText(date, w / 2, h - 15);
    }
  },

  // ========== PARTY COLLECTION ==========
  {
    id: 'birthday-bash',
    name: 'Birthday Bash',
    type: 'builtin',
    category: 'party',
    preview: 'bg-gradient-to-br from-yellow-400 to-orange-500',
    renderBackground: (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, '#FFD700');
      gradient.addColorStop(0.5, '#FF6B6B');
      gradient.addColorStop(1, '#4ECDC4');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    },
    renderOverlay: (ctx, w, h) => {
      const border = 50;

      // Confetti on border
      const confettiColors = ['#FF6B6B', '#4ECDC4', '#FFE66D', '#FF69B4', '#95E1D3'];
      for (let i = 0; i < 40; i++) {
        ctx.fillStyle = confettiColors[Math.floor(Math.random() * confettiColors.length)];
        ctx.save();
        const x = Math.random() * w;
        const y = Math.random() * border;
        ctx.translate(x, y);
        ctx.rotate(Math.random() * Math.PI);
        ctx.fillRect(-5, -2, 10, 4);
        ctx.restore();

        ctx.save();
        ctx.translate(x, h - border + y);
        ctx.rotate(Math.random() * Math.PI);
        ctx.fillRect(-5, -2, 10, 4);
        ctx.restore();
      }

      ctx.fillStyle = '#FF1493';
      ctx.font = 'bold 18px "Comic Sans MS", cursive';
      ctx.textAlign = 'center';
      ctx.fillText('🎂 Happy Birthday! 🎂', w / 2, h - 18);

      ctx.font = '24px Arial';
      ctx.fillText('🎈', 15, 35);
      ctx.fillText('🎈', w - 35, 35);
      ctx.fillText('🎁', 15, h - 30);
      ctx.fillText('🎁', w - 35, h - 30);
    }
  },
  {
    id: 'celebration',
    name: 'Celebration',
    type: 'builtin',
    category: 'party',
    preview: 'bg-gradient-to-br from-purple-500 to-indigo-600',
    renderBackground: (ctx, w, h) => {
      const gradient = ctx.createLinearGradient(0, 0, w, h);
      gradient.addColorStop(0, '#667eea');
      gradient.addColorStop(1, '#764ba2');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);
    },
    renderOverlay: (ctx, w, h) => {
      const border = 50;

      // Stars and sparkles
      ctx.fillStyle = '#FFD700';
      const drawStar = (x, y, size) => {
        ctx.beginPath();
        for (let i = 0; i < 5; i++) {
          const angle = (i * 4 * Math.PI) / 5 - Math.PI / 2;
          const px = x + Math.cos(angle) * size;
          const py = y + Math.sin(angle) * size;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      };

      drawStar(20, 25, 10);
      drawStar(w - 20, 25, 10);
      drawStar(20, h - 25, 10);
      drawStar(w - 20, h - 25, 10);
      drawStar(w / 2, 20, 12);

      ctx.fillStyle = '#fff';
      for (let i = 0; i < 30; i++) {
        const x = Math.random() * border;
        const y = border + Math.random() * (h - border * 2);
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w - x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#fff';
      ctx.font = 'bold 16px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('✨ Celebrate! ✨', w / 2, h - 18);
    }
  },

  // ========== NATURE COLLECTION ==========
  {
    id: 'floral-garden',
    name: 'Floral Garden',
    type: 'builtin',
    category: 'nature',
    preview: 'bg-gradient-to-br from-green-200 to-pink-200',
    renderBackground: (ctx, w, h) => {
      ctx.fillStyle = '#E8F5E9';
      ctx.fillRect(0, 0, w, h);
    },
    renderOverlay: (ctx, w, h) => {
      // Draw flower
      const drawFlower = (x, y, size, petalColor) => {
        ctx.fillStyle = petalColor;
        for (let i = 0; i < 5; i++) {
          const angle = (i * Math.PI * 2) / 5 - Math.PI / 2;
          ctx.beginPath();
          ctx.ellipse(
            x + Math.cos(angle) * size * 0.4,
            y + Math.sin(angle) * size * 0.4,
            size * 0.35, size * 0.2,
            angle, 0, Math.PI * 2
          );
          ctx.fill();
        }
        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.arc(x, y, size * 0.18, 0, Math.PI * 2);
        ctx.fill();
      };

      // Draw leaf
      const drawLeaf = (x, y, angle) => {
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(angle);
        ctx.fillStyle = '#4CAF50';
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(8, -8, 20, 0);
        ctx.quadraticCurveTo(8, 8, 0, 0);
        ctx.fill();
        ctx.restore();
      };

      drawFlower(25, 25, 25, '#FF69B4');
      drawFlower(w - 25, 25, 25, '#FFB6C1');
      drawFlower(25, h - 25, 25, '#DDA0DD');
      drawFlower(w - 25, h - 25, 25, '#FF69B4');
      drawFlower(w / 2, 22, 28, '#FFB6C1');
      drawFlower(w / 2, h - 22, 28, '#FF69B4');

      drawLeaf(w / 4, 20, -0.3);
      drawLeaf(w * 3 / 4, 20, 0.3);
      drawLeaf(w / 4, h - 20, 0.3);
      drawLeaf(w * 3 / 4, h - 20, -0.3);
    }
  },
  {
    id: 'ocean-waves',
    name: 'Ocean Waves',
    type: 'builtin',
    category: 'nature',
    preview: 'bg-gradient-to-br from-blue-400 to-cyan-300',
    render: (ctx, w, h) => {
      const border = 50;

      // Fill entire canvas with ocean gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, h);
      gradient.addColorStop(0, '#0077B6');
      gradient.addColorStop(0.5, '#00B4D8');
      gradient.addColorStop(1, '#90E0EF');

      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, w, h);

      // Waves
      ctx.strokeStyle = 'rgba(255,255,255,0.5)';
      ctx.lineWidth = 2;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        for (let x = 0; x < w; x += 5) {
          const y = 15 + i * 12 + Math.sin(x * 0.05 + i) * 5;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        for (let x = 0; x < w; x += 5) {
          const y = h - 35 + i * 12 + Math.sin(x * 0.05 + i + 2) * 5;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Bubbles
      ctx.fillStyle = 'rgba(255,255,255,0.4)';
      for (let i = 0; i < 15; i++) {
        const x = Math.random() * border;
        const y = border + Math.random() * (h - border * 2);
        const r = 2 + Math.random() * 4;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.arc(w - x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.fillStyle = '#fff';
      ctx.font = '14px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('🌊 Ocean Vibes 🌊', w / 2, h - 18);
    }
  }
];

// Get unique categories
const categories = [...new Set(frames.map(f => f.category))];
const categoryNames = {
  basic: 'Basic',
  elegant: 'Elegant',
  cute: 'Cute',
  retro: 'Retro',
  party: 'Party',
  nature: 'Nature'
};

function FrameSelector({ selectedFrame, onFrameChange, customFrames = [], onAddCustomFrame }) {
  const fileInputRef = useRef(null);

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const img = new Image();
      img.onload = () => {
        const newFrame = {
          id: `custom-${Date.now()}`,
          name: file.name.split('.')[0],
          type: 'image',
          imageUrl: event.target.result,
          category: 'custom'
        };
        if (onAddCustomFrame) {
          onAddCustomFrame(newFrame);
        }
        onFrameChange(newFrame);
      };
      img.src = event.target.result;
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const allFrames = [...frames, ...customFrames];

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-gray-700">Pilih Frame</h3>

      {categories.map((category) => {
        const categoryFrames = allFrames.filter(f => f.category === category);
        if (categoryFrames.length === 0) return null;

        return (
          <div key={category} className="space-y-2">
            <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
              {categoryNames[category] || category}
            </span>
            <div className="grid grid-cols-3 gap-2">
              {categoryFrames.map((frame) => (
                <button
                  key={frame.id}
                  onClick={() => onFrameChange(frame)}
                  className={`relative p-2 rounded-lg border-2 transition-all ${
                    selectedFrame?.id === frame.id
                      ? 'border-purple-500 ring-2 ring-purple-200'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <div
                    className={`w-full aspect-[4/3] rounded ${frame.preview || 'bg-gray-100'}`}
                  />
                  <span className="block mt-1 text-xs text-gray-600 truncate">
                    {frame.name}
                  </span>
                </button>
              ))}
            </div>
          </div>
        );
      })}

      {/* Custom upload section */}
      <div className="space-y-2">
        <span className="text-xs font-medium text-gray-500 uppercase tracking-wide">
          Custom
        </span>
        <div className="grid grid-cols-3 gap-2">
          {customFrames.map((frame) => (
            <button
              key={frame.id}
              onClick={() => onFrameChange(frame)}
              className={`relative p-2 rounded-lg border-2 transition-all ${
                selectedFrame?.id === frame.id
                  ? 'border-purple-500 ring-2 ring-purple-200'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div
                className="w-full aspect-[4/3] rounded bg-cover bg-center"
                style={{ backgroundImage: `url(${frame.imageUrl})` }}
              />
              <span className="block mt-1 text-xs text-gray-600 truncate">
                {frame.name}
              </span>
            </button>
          ))}

          {/* Upload button */}
          <button
            onClick={() => fileInputRef.current?.click()}
            className="p-2 rounded-lg border-2 border-dashed border-gray-300 hover:border-purple-400 transition-all"
          >
            <div className="w-full aspect-[4/3] rounded bg-gray-50 flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
            <span className="block mt-1 text-xs text-gray-500">Upload</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png"
            onChange={handleFileUpload}
            className="hidden"
          />
        </div>
      </div>

      <p className="text-xs text-gray-400">
        Upload PNG transparan untuk frame custom
      </p>
    </div>
  );
}

export default FrameSelector;
export { frames };
