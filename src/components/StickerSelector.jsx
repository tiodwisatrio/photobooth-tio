const stickerCategories = [
  {
    id: 'emotions',
    name: 'Emosi',
    stickers: ['😀', '😂', '🥰', '😍', '🤩', '😎', '🥳', '😜', '🤪', '😇', '🥺', '😭', '😱', '🤯', '🫣']
  },
  {
    id: 'love',
    name: 'Love',
    stickers: ['❤️', '💕', '💖', '💗', '💓', '💘', '💝', '😘', '💋', '🫶', '💑', '💏', '🥰', '😍', '🌹']
  },
  {
    id: 'celebration',
    name: 'Celebration',
    stickers: ['🎉', '🎊', '🎈', '🎂', '🎁', '🥳', '🎆', '🎇', '✨', '🌟', '⭐', '💫', '🎵', '🎶', '🎤']
  },
  {
    id: 'accessories',
    name: 'Accessories',
    stickers: ['👑', '🎀', '🎩', '👒', '🧢', '👓', '🕶️', '💄', '💍', '📿', '👛', '🎒', '💎', '🌂', '🦋']
  },
  {
    id: 'food',
    name: 'Food',
    stickers: ['🍕', '🍔', '🍟', '🌭', '🍿', '🧁', '🍩', '🍪', '🎂', '🍦', '🧋', '☕', '🍹', '🍷', '🥤']
  },
  {
    id: 'nature',
    name: 'Nature',
    stickers: ['🌸', '🌺', '🌻', '🌷', '🌹', '🍀', '🌈', '☀️', '🌙', '⭐', '🔥', '💧', '❄️', '🦋', '🐾']
  },
  {
    id: 'symbols',
    name: 'Symbols',
    stickers: ['💯', '✅', '❌', '❓', '❗', '💢', '💥', '💫', '🔥', '✨', '💤', '💬', '👍', '👎', '✌️']
  },
  {
    id: 'arrows',
    name: 'Arrows',
    stickers: ['➡️', '⬅️', '⬆️', '⬇️', '↗️', '↘️', '↙️', '↖️', '🔄', '🔃', '▶️', '◀️', '🔼', '🔽', '⏩']
  }
];

function StickerSelector({ onAddSticker }) {
  return (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-gray-700">Stickers</h3>
      <div className="max-h-48 overflow-y-auto space-y-3 pr-2">
        {stickerCategories.map((category) => (
          <div key={category.id} className="space-y-1">
            <span className="text-xs text-gray-500">{category.name}</span>
            <div className="flex flex-wrap gap-1">
              {category.stickers.map((sticker, index) => (
                <button
                  key={`${category.id}-${index}`}
                  onClick={() => onAddSticker(sticker)}
                  className="w-9 h-9 flex items-center justify-center text-xl hover:bg-gray-100 rounded-lg transition-all hover:scale-110 active:scale-95"
                  title={`Add ${sticker}`}
                >
                  {sticker}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="text-xs text-gray-400">Klik sticker untuk menambahkan, drag untuk memindahkan</p>
    </div>
  );
}

export default StickerSelector;
export { stickerCategories };
