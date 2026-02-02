const gridLayouts = [
  { id: '1x1', name: '1 Foto', cols: 1, rows: 1, total: 1 },
  { id: '2x2', name: '4 Foto', cols: 2, rows: 2, total: 4 },
  { id: '1x4', name: 'Strip', cols: 1, rows: 4, total: 4 },
  { id: '2x3', name: '6 Foto', cols: 2, rows: 3, total: 6 },
];

function GridSelector({ selectedGrid, onGridChange }) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-700">Layout</h3>
      <div className="flex flex-wrap gap-2">
        {gridLayouts.map((grid) => (
          <button
            key={grid.id}
            onClick={() => onGridChange(grid)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedGrid.id === grid.id
                ? 'bg-blue-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {grid.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default GridSelector;
export { gridLayouts };
