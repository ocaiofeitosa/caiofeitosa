import localFont from 'next/font/local';
import { Roboto } from 'next/font/google';

export const visuelt = localFont({
    src: [
        {
            path: './fonts/VisueltPro-Light.woff2', weight: '300', style: 'normal'
        },
        {
            path: './fonts/VisueltPro-Regular.woff2', weight: '400', style: 'normal'
        },
        {
            path: './fonts/VisueltPro-Medium.woff2', weight: '500', style: 'normal'
        },
        {
            path: './fonts/VisueltPro-Bold.woff2', weight: '700', style: 'normal'
        }
    ],
    variable: '--font-visuelt',
    display: 'swap'
})

export const roboto = Roboto({
    subsets: ["latin"],
    weight: ['400', '500', '700'],
    variable: '--font-roboto',
    display: 'swap'
})