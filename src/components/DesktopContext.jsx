import React from 'react';

const DesktopContext = React.createContext();

export function DesktopProvider({children}) {

    const [currentDesktop, setCurrentDesktop] = React.useState('about');

    const [desktops, setDesktops] = React.useState([
        {
            id: 'about',
            windows:['about', ''],
        },
        {
            id: 'projects',
            windows: [
                {
                    id: 'randrum',
                    isOpened: false,
                    zIndex: 0,
                    position: 100,
                    size: 100,
                    infoOpened: false,
                    logOpened: false,
                },
                {
                    id: 'soon',
                    isOpened: false,
                    zIndex: 0,
                    position: 100,
                    size: 100,
                    infoOpened: false,
                    logOpened: false,
                },
                {
                    id: 'ubook',
                    isOpened: false,
                    zIndex: 0,
                    position: 100,
                    size: 100,
                    infoOpened: false,
                    logOpened: false,
                },
                {
                    id: 'streetSwipe',
                    isOpened: false,
                    zIndex: 0,
                    position: 100,
                    size: 100,
                    infoOpened: false,
                    logOpened: false,
                },
                {
                    id: 'birdbox',
                    isOpened: false,
                    zIndex: 0,
                    position: 100,
                    size: 100,
                    infoOpened: false,
                    logOpened: false,
                },
                {
                    id: 'rhysleep',
                    isOpened: false,
                    zIndex: 0,
                    position: 100,
                    size: 100,
                    infoOpened: false,
                    logOpened: false,
                },
            ]
        },
        {
            id: 'playground',
            windows: [
                {
                    id: 'daduck',
                    isOpened: false,
                    zIndex: 0,
                    position: 100,
                    size: 100,
                },
            ],
        }
    ]);

    return (
        <DesktopContext.Provider
            value={{
                currentDesktop,
                setCurrentDesktop,
                desktops,
                setDesktops,
            }}
        >
            {children}
        </DesktopContext.Provider>
    )
}

export const useDesktop = () => React.useContext(DesktopContext);