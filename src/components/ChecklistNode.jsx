function ChecklistNode({
  node,
  path,
  onToggle,
  onAdd,
  onRemove,
  onEdit,
  totalLevels,
  level = 0,
}) {
  const children = node.Children ?? [];
  const sortedChildren = children
    .map((child, index) => ({
      child,
      originalIndex: index,
    }))
    .sort((a, b) => {
      const aIsLeaf = (a.child.Children ?? []).length === 0;
      const bIsLeaf = (b.child.Children ?? []).length === 0;

      if (aIsLeaf === bIsLeaf) {
        return 0;
      }

      return aIsLeaf ? -1 : 1;
    });
  const nodeColor = getNodeColor(level, totalLevels);

  function getNodeColor(currentLevel, currentTotalLevels) {
    if (currentTotalLevels === 3) {
      const colors = ['#2f855a', '#d69e2e', '#c53030'];
      return colors[currentLevel] ?? colors[colors.length - 1];
    }

    const maxLevel = Math.max(currentTotalLevels - 1, 1);
    const hue = 120 - (120 * currentLevel) / maxLevel;

    return `hsl(${hue}, 65%, 45%)`;
  }

  function handleEdit() {
    const newName = window.prompt('Enter a new name for this node:', node.Name);

    if (newName === null) {
      return;
    }

    onEdit(path, newName);
  }

  return (
    <div
      style={{
        paddingLeft: level * 16,
        marginTop: level === 0 ? 0 : 10,
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: 8,
          padding: '10px 12px',
          borderLeft: `4px solid ${nodeColor}`,
          backgroundColor: `${nodeColor}12`,
          borderRadius: 8,
        }}
      >
        <label
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            cursor: 'pointer',
            fontWeight: level === 0 ? 700 : 500,
            color: nodeColor,
          }}
        >
          <input
            type="checkbox"
            checked={node.Completed}
            onChange={() => onToggle(path)}
          />
          <span>{node.Name}</span>
        </label>
        <button type="button" onClick={() => onAdd(path)}>
          Add child
        </button>
        <button type="button" onClick={handleEdit}>
          Edit node
        </button>
        {path.length > 0 && (
          <button type="button" onClick={() => onRemove(path)}>
            Remove child
          </button>
        )}
      </div>

      {children.length > 0 && (
        <div style={{ marginTop: 8 }}>
          {sortedChildren.map(({ child, originalIndex }) => (
            <ChecklistNode
              key={`${child.Name}-${originalIndex}`}
              node={child}
              path={[...path, originalIndex]}
              onToggle={onToggle}
              onAdd={onAdd}
              onRemove={onRemove}
              onEdit={onEdit}
              totalLevels={totalLevels}
              level={level + 1}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default ChecklistNode;
