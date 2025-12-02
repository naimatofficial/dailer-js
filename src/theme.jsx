import { extendTheme } from '@chakra-ui/react';

const mainTheme = extendTheme({
	fonts: {
		heading: `'Source Sans 3', Arial, sans-serif`,
		body: `'Source Sans 3', Arial, sans-serif`,
	},
	colors: {
		brand: {
			50: '#FAF7E7',
			100: '#F5ECCB',
			200: '#EDD199',
			300: '#E5B668',
			400: '#D99A36',
			500: '#B79045',
			600: '#B79045',
			700: '#755A24',
			800: '#544013',
			900: '#332602',
		},

		jambonz: {
			50: '#FAF7E7',
			100: '#F5ECCB',
			200: '#EDD199',
			300: '#E5B668',
			400: '#D99A36',
			500: '#B79045',
			600: '#B79045',
			700: '#755A24',
			800: '#544013',
			900: '#332602',
		},
		// jambonz: {
		// 	0: '#EDDEE3',
		// 	50: '#ffe1f1',
		// 	100: '#ffb3c6',
		// 	200: '#fc839d',
		// 	300: '#fa5575',
		// 	400: '#f8274e',
		// 	450: '#BD4782',
		// 	500: '#BB225B',
		// 	550: '#DA1C5C',
		// 	600: '#c60921',
		// 	700: '#99081a',
		// 	800: '#6c0714',
		// 	900: '#44060d',
		// },
		grey: {
			50: '#FFFFFF',
			75: '#F9F9F9',
			100: '#F5F5F5',
			200: '#ECECEC',
			300: '#E3E3E3',
			400: '#D9D9D9',
			500: '#EBEBEB',
			600: '#BFBFBF',
			700: '#969696',
			800: '#6D6D6D',
			900: '#434343',
		},
		greenish: {
			500: '#158477',
		},
		blue: {
			600: '#4492FF', //for toggle icon
		},
	},
	components: {
		FormLabel: {
			baseStyle: {
				_parent: { name: 'form' },
				fontSize: '14px',
				fontWeight: 'normal',
			},
		},
		Input: {
			baseStyle: {
				field: {
					_parent: { name: 'form' },
					fontSize: '14px',
					fontWeight: 'bold',
				},
			},
		},
	},
});

export const colors = {
	//to use outside of chakra component
	jambonz: '#D99A36',
};

export default mainTheme;
