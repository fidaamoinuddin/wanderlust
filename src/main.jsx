import React from 'react';
import {createRoot} from 'react-dom/client';
import {Root} from './common';
import App,{config,initial} from './App';
import './base.css';
import './theme.css';
createRoot(document.getElementById('root')).render(<Root config={config} initial={initial} App={App}/>);
