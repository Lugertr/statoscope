import React, {useMemo, useState} from 'react';
import {AsideHeader, type AsideHeaderItem} from '@gravity-ui/navigation';

const App: React.FC = () => {
  const [compact, setCompact] = useState(false);
  const [currentId, setCurrentId] = useState('dashboard');

  const subheaderItems = useMemo<AsideHeaderItem[]>(
    () => [
      {
        id: 'workspace',
        title: 'Workspace',
        onItemClick: () => setCurrentId('workspace'),
      },
      {
        id: 'docs',
        title: 'Docs',
        onItemClick: () => setCurrentId('docs'),
      },
    ],
    [],
  );

  const menuItems = useMemo<AsideHeaderItem[]>(
    () => [
      {
        id: 'dashboard',
        title: 'Dashboard',
        current: currentId === 'dashboard',
        onItemClick: () => setCurrentId('dashboard'),
      },
      {
        id: 'projects',
        title: 'Projects',
        current: currentId === 'projects',
        onItemClick: () => setCurrentId('projects'),
      },
      {
        id: 'settings',
        title: 'Settings',
        current: currentId === 'settings',
        onItemClick: () => setCurrentId('settings'),
      },
    ],
    [currentId],
  );

  return (
    <AsideHeader
      compact={compact}
      onChangeCompact={setCompact}
      headerDecoration
      subheaderItems={subheaderItems}
      menuItems={menuItems}
      renderContent={({size}) => (
        <div style={{paddingLeft: size, padding: 24}}>
          <h1>Current: {currentId}</h1>
        </div>
      )}
    />
  );
};

export default App;