import { useState } from 'react';
import ChecklistNode from './components/ChecklistNode.jsx';
import './App.css';

const sampleChecklist = {
  Name: 'Launch feature',
  Completed: false,
  Children: [
    {
      Name: 'Write requirements',
      Completed: true,
    },
    {
      Name: 'Build UI',
      Completed: false,
      Children: [
        {
          Name: 'Create checklist component',
          Completed: false,
        },
        {
          Name: 'Hook up state later',
          Completed: false,
        },
      ],
    },
  ],
};

const newChecklistItem = {
  Name: 'New Item',
  Completed: false,
};

function toggleNodeAtPath(node, path) {
  if (path.length === 0) {
    return {
      ...node,
      Completed: !node.Completed,
    };
  }

  const [childIndex, ...restPath] = path;
  const children = node.Children ?? [];

  return {
    ...node,
    Children: children.map((child, index) =>
      index === childIndex ? toggleNodeAtPath(child, restPath) : child
    ),
  };
}

function addChildAtPath(node, path) {
  if (path.length === 0) {
    return {
      ...node,
      Children: [...(node.Children ?? []), { ...newChecklistItem }],
    };
  }

  const [childIndex, ...restPath] = path;
  const children = node.Children ?? [];

  return {
    ...node,
    Children: children.map((child, index) =>
      index === childIndex ? addChildAtPath(child, restPath) : child
    ),
  };
}

function removeNodeAtPath(node, path) {
  const [childIndex, ...restPath] = path;

  if (restPath.length === 0) {
    return {
      ...node,
      Children: (node.Children ?? []).filter((_, index) => index !== childIndex),
    };
  }

  const children = node.Children ?? [];

  return {
    ...node,
    Children: children.map((child, index) =>
      index === childIndex ? removeNodeAtPath(child, restPath) : child
    ),
  };
}

function editNodeAtPath(node, path, newName) {
  if (path.length === 0) {
    return {
      ...node,
      Name: newName,
    };
  }

  const [childIndex, ...restPath] = path;
  const children = node.Children ?? [];

  return {
    ...node,
    Children: children.map((child, index) =>
      index === childIndex ? editNodeAtPath(child, restPath, newName) : child
    ),
  };
}

function getLeafNodeNames(node) {
  const children = node.Children ?? [];

  if (children.length === 0) {
    return [node.Name];
  }

  return children.flatMap((child) => getLeafNodeNames(child));
}

function getTotalLevels(node) {
  const children = node.Children ?? [];

  if (children.length === 0) {
    return 1;
  }

  return 1 + Math.max(...children.map((child) => getTotalLevels(child)));
}

function App() {
  const [tree, setTree] = useState(sampleChecklist);
  const baseResourcesRequired = [...new Set(getLeafNodeNames(tree))].sort((a, b) =>
    a.localeCompare(b)
  );
  const totalLevels = getTotalLevels(tree);

  function handleToggle(path) {
    setTree((currentTree) => toggleNodeAtPath(currentTree, path));
  }

  function handleAdd(path) {
    setTree((currentTree) => addChildAtPath(currentTree, path));
  }

  function handleRemove(path) {
    setTree((currentTree) => removeNodeAtPath(currentTree, path));
  }

  function handleEdit(path, newName) {
    setTree((currentTree) => editNodeAtPath(currentTree, path, newName));
  }

  return (
    <main className="app">
      <h1>Resource Checklist</h1>
      <ChecklistNode
        node={tree}
        path={[]}
        onToggle={handleToggle}
        onAdd={handleAdd}
        onRemove={handleRemove}
        onEdit={handleEdit}
        totalLevels={totalLevels}
      />
      <section className="base-resources">
        <h2>Base Resources Required</h2>
        <ul>
          {baseResourcesRequired.map((name, index) => (
            <li key={`${name}-${index}`}>{name}</li>
          ))}
        </ul>
      </section>
    </main>
  );
}

export default App;
