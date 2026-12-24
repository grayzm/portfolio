import React from 'react';

const DesktopContext = React.createContext();

export function DesktopProvider({children}) {

    const [desktops, setDesktops] = React.useState([
        {
            id: 'profile',
            windows:[
                {
                    id: 'about',
                    isOpened: true,
                    zIndex: 6,
                    position: { top: '5%', left: '10%' }, 
                    size: { width: '516px', height: '260px' } 
                },
                {
                    id: 'edu',
                    isOpened: true,
                    zIndex: 0,
                    position: { top: '12%', left: '70%' }, 
                    size: { width: '360px', height: '360px' } 
                },
                {
                    id: 'tools',
                    isOpened: true,
                    zIndex: 5,
                    position: { top: '18%', left: '48%' }, 
                    size: { width: '270px', height: '386px' } 
                },
                {
                    id: 'interests',
                    isOpened: true,
                    zIndex: 0,
                    position: { top: '45%', left: '13%' }, 
                    size: { width: '460px', height: '284px' } 
                },
                {
                    id: 'contacts',
                    isOpened: true,
                    zIndex: 7,
                    position: { top: '70%', left: '60%' }, 
                    size: { width: '442px', height: '160px' } 
                },
            ],
        },
        {
            id: 'projects',
            windows: [
                {
                    id: 'randrum',
                    isOpened: false,
                    zIndex: 0,
                    position: { top: '3%', left: '10%' },
                    size: { width: '70vw', height: '64vh' },
                    infoOpened: false,
                    logOpened: false,
                },
                {
                    id: 'soon',
                    isOpened: true,
                    zIndex: 0,
                    position: { top: '5%', left: '15%' },
                    size: { width: '77vw', height: '60vh' },
                    infoOpened: false,
                    logOpened: false,
                },
                {
                    id: 'ubook',
                    isOpened: false,
                    zIndex: 0,
                    position: { top: '12%', left: '15%' },
                    size: { width: '60vw', height: '64vh' },
                    infoOpened: false,
                    logOpened: false,
                },
                {
                    id: 'streetSwipe',
                    isOpened: false,
                    zIndex: 0,
                    position: { top: '16%', left: '20%' },
                    size: { width: '60vw', height: '64vh' },
                    infoOpened: false,
                    logOpened: false,
                },
                {
                    id: 'birdbox',
                    isOpened: false,
                    zIndex: 0,
                    position: { top: '6%', left: '22%' },
                    size: { width: '64vw', height: '66vh' },
                    infoOpened: false,
                    logOpened: false,
                },
                {
                    id: 'rhysleep',
                    isOpened: false,
                    zIndex: 0,
                    position: { top: '18%', left: '24%' },
                    size: { width: '60vw', height: '64vh' },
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
                    position: { top: '8%', left: '36%' },
                    size: { width: '400px', height: '640px' },
                },
            ],
        }
    ]);

    const [currentDesktop, setCurrentDesktop] = React.useState('profile');
    const highestZIndex = React.useRef(5);

    const openWindow = (desktopId, windowId) => {
        highestZIndex.current += 1;

        setDesktops(prev =>
            prev.map(desktop => {
                if (desktop.id !== desktopId) return desktop;

                return {
                    ...desktop,
                    windows: desktop.windows.map(window => {
                        if (window.id !== windowId) return window;

                        return {
                            ...window,
                            isOpened: true,
                            zIndex: highestZIndex.current
                        };
                    })
                };
            })
        );
    };

    const openWindowFromURL = (desktopId, windowId) => {
        const desktop = desktops.find((desktop) => desktop.id === desktopId);

        const windowExists = desktop?.windows.some((window) => window.id === windowId);

        if (!windowExists) return;

        setCurrentDesktop(desktopId);
        openWindow(desktopId, windowId);
    };

    React.useEffect(() => {
        const hash = window.location.hash.slice(1);

        if (!hash) return;

        const [desktopId, windowId] = hash.split('/');

        openWindowFromURL(desktopId, windowId);
    }, []);

    // const openLinkedWindow = (desktopId, windowId) => {
    //     openWindow(desktopId, windowId);

    //     window.history.pushState(null, '',`#${desktopId}/${windowId}`);
    // }

    const closeWindow = (desktopId, windowId) => {
        setDesktops(prev =>
            prev.map(desktop => {
                if (desktop.id !== desktopId) return desktop;

                return {
                    ...desktop,
                    windows: desktop.windows.map(window => {
                        if (window.id !== windowId) return window;

                        return {
                            ...window,
                            isOpened: false
                        };
                    })
                };
            })
        );
    };

    const bringWindowToFront = (desktopId, windowId) => {
        highestZIndex.current += 1;

        setDesktops(prev => 
            prev.map(desktop => {
                if (desktop.id !== desktopId) return desktop;

                return {
                    ...desktop,
                    windows: desktop.windows.map(window =>
                        window.id === windowId
                            ? { ...window, zIndex: highestZIndex.current }
                            : window
                    )
                };
            })
        );
    };

    const updateWindow = (desktopId, windowId, updates) => {
        setDesktops(prev =>
            prev.map(desktop => {
                if (desktop.id !== desktopId) return desktop;

                return {
                    ...desktop,
                    windows: desktop.windows.map(window =>
                        window.id === windowId
                            ? { ...window, ...updates }
                            : window
                    )
                };
            })
        );
    };

    return (
        <DesktopContext.Provider
            value={{
                currentDesktop,
                setCurrentDesktop,
                desktops,
                setDesktops,
                openWindow,
                closeWindow,
                bringWindowToFront,
                updateWindow,
            }}
        >
            {children}
        </DesktopContext.Provider>
    )
}

export const useDesktop = () => React.useContext(DesktopContext);