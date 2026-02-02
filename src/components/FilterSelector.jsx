const filters = [
  { id: 'none', name: 'Normal', preview: '' },
  { id: 'grayscale', name: 'B&W', preview: 'grayscale(100%)' },
  { id: 'sepia', name: 'Sepia', preview: 'sepia(100%)' },
  { id: 'vintage', name: 'Vintage', preview: 'sepia(50%) contrast(90%) brightness(90%)' },
  { id: 'warm', name: 'Warm', preview: 'sepia(30%) saturate(140%)' },
  { id: 'cool', name: 'Cool', preview: 'saturate(80%) hue-rotate(180deg)' },
  { id: 'bright', name: 'Bright', preview: 'brightness(120%) contrast(110%)' },
  { id: 'noir', name: 'Noir', preview: 'grayscale(100%) contrast(120%)' },
];

function FilterSelector({ selectedFilter, onFilterChange }) {
  return (
    <div className="space-y-2">
      <h3 className="text-sm font-semibold text-gray-700">Filter</h3>
      <div className="flex flex-wrap gap-2">
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => onFilterChange(filter.id)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
              selectedFilter === filter.id
                ? 'bg-purple-600 text-white shadow-md'
                : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
            }`}
          >
            {filter.name}
          </button>
        ))}
      </div>
    </div>
  );
}

export default FilterSelector;
export { filters };
