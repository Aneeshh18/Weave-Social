import { extendTheme, type ThemeConfig } from '@chakra-ui/react';
import { mode } from '@chakra-ui/theme-tools';

const styles = {
    global: (props: any) => ({
        body: {
            color: mode('gray.800', 'whiteAlpha.900')(props),
            bg: mode('gray.100', '#101010')(props),
        }
    })
}

const config: ThemeConfig = {
    initialColorMode: 'dark',
    useSystemColorMode: true,
};

const colors = {
    gray: {
        light: "#616161",
        dark: "#1e1e1e"
    }
};

// const components = {
//     Button: {
//         baseStyle: {
//             _focus: { boxShadow: 'none' },
//         },
//     },
//     Card: {
//         baseStyle: {
//             container: {
//                 backgroundColor: 'rgba(255,255,255,0.03)',
//                 borderColor: 'whiteAlpha.100',
//             },
//             body: {
//                 padding: '4',
//             },
//         },
//     },
//     FormLabel: {
//         baseStyle: {
//             fontSize: 'sm',
//             marginBottom: '1',
//         },
//     },
// };

const theme = extendTheme({ styles, config, colors });

export default theme;
