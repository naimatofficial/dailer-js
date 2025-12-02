import React from 'react';
import ReactDOM from 'react-dom';
import { ChakraProvider } from '@chakra-ui/react';
import mainTheme from './theme';
import WindowApp from './window/app';

// React 17 render
ReactDOM.render(
	<React.StrictMode>
		<ChakraProvider theme={mainTheme}>
			<WindowApp />
		</ChakraProvider>
	</React.StrictMode>,
	document.getElementById('root')
);
