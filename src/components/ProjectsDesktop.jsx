import React from 'react';
import '../styles/ProjectsDesktop.css'
import { useSoundFX } from './useSoundFX.jsx';
import { AnimatePresence } from 'motion/react';
import { useDesktop } from './DesktopContext.jsx';

import randrumIcon from '../assets/icons/randrum.png';
import soonIcon from '../assets/icons/soon.png';
import ubookIcon from '../assets/icons/ubook.png';
import streetSwipeIcon from '../assets/icons/street-swipe2.png';
import birdboxIcon from '../assets/icons/birdbox.png';
import rhysleepIcon from '../assets/icons/rhysleep.png';
import { FileCode, LucideVolumeOff, FolderClosed } from 'lucide-react';

import RandrumContents from '../components/project-components/Randrum.jsx';
import SoonContents from '../components/project-components/Soon.jsx';
import UBookContents from '../components/project-components/UBook.jsx';
import StreetSwipeContents from '../components/project-components/StreetSwipe.jsx';
import BirdboxContents from '../components/project-components/Birdbox.jsx';
import RhysleepContents from '../components/project-components/Rhysleep.jsx';

export default function ProjectsDesktop() {

    const { desktops, openLinkedWindow, closeWindow, bringWindowToFront, updateWindow } = useDesktop();

    const sounds = useSoundFX();

    const folderContents = {
        randrum: RandrumContents,
        soon: SoonContents,
        ubook: UBookContents,
        'street-swipe': StreetSwipeContents,
        birdbox: BirdboxContents,
        rhysleep: RhysleepContents,
    };

    const folders = [
        { 
            id: 'randrum', 
            name: 'randrum', 
            type: 'app', 
            iconType: 'img', 
            icon: randrumIcon, 
            defaultPosition: { top: '3%', left: '10%' },
            defaultSize: { width: '70vw', height: '64vh' },
        },
        { 
            id: 'soon', 
            name: 'soon', 
            type: 'game', 
            iconType: 'img', 
            icon: soonIcon,
            defaultPosition: { top: '5%', left: '12%' },
            defaultSize: { width: '77vw', height: '60vh' },
        },
        { 
            id: 'ubook', 
            name: 'ubook', 
            type: 'app', 
            iconType: 'img', 
            icon: ubookIcon,
            defaultPosition: { top: '12%', left: '15%' },
            defaultSize: { width: '60vw', height: '64vh' },
        },
        { 
            id: 'streetSwipe', 
            name: 'street-swipe', 
            type: 'game', 
            iconType: 'img', 
            icon: streetSwipeIcon, 
            defaultPosition: { top: '16%', left: '20%' },
            defaultSize: { width: '60vw', height: '64vh' },
        },
        { 
            id: 'birdbox', 
            name: 'birdbox', 
            type: 'game', 
            iconType: 'img', 
            icon: birdboxIcon, 
            defaultPosition: { top: '6%', left: '22%' },
            defaultSize: { width: '64vw', height: '66vh' },
        },
        { 
            id: 'rhysleep', 
            name: 'rhysleep', 
            type: 'app', 
            iconType: 'img', 
            icon: rhysleepIcon, 
            defaultPosition: { top: '18%', left: '24%' },
            defaultSize: { width: '60vw', height: '64vh' },
        },
    ]

    const projectsDesktop = desktops.find(desktop => desktop.id === 'projects');

    const highestZIndex = React.useRef(5);

    const openFolder = (folder) => {
        const existingWindow = desktops
        .find(desktop => desktop.id === 'projects')
        ?.windows.find(window => window.id === folder.id);

        if (existingWindow?.isOpened) {
            bringToFront(folder.id);
            triggerShake(folder.id);
            return;
        }

        sounds.playClick();
        openLinkedWindow('projects', folder.id);
    };

    const closeFolder = (windowId) => {
        closeWindow('projects', windowId);
    };

    const bringToFront = (windowId) => {
        bringWindowToFront('projects', windowId);
    };

    const [shakeFolder, setShakeFolder] = React.useState(null)
        
    function triggerShake(windowId) {
        const isOpened = desktops
            .find(desktop => desktop.id === 'projects')
            ?.windows.some(window => window.id === windowId && window.isOpened);
    
        if (!isOpened) return;
    
        setShakeFolder(windowId);

        setTimeout(() => {
            setShakeFolder(null)
        }, 400);
    }

    const updatePosition = (windowId, position) => {
        updateWindow('projects', windowId, { position });
    };

    const updateSize = (windowId, size) => {
        updateWindow('projects', windowId, { size });
    };

    return (
        <div className='projects-desktop'>
            <div className='folder-container'>
                {folders.map((folder) => (
                    <div 
                        className='hover-container'
                        key={folder.id}
                        onClick={() => {
                            openFolder(folder);
                        }}
                    >
                        <div className='flex flex-column' style={{ height: '56px', justifyContent: 'center' }}>
                            {folder.iconType === 'img' ? (
                                    <img src={folder.icon} alt={folder.icon}></img>
                                ) : (
                                    <folder.icon className='folder-icon' size={56} strokeWidth={0.8} />
                                )
                            }
                        </div>
                        <p>{folder.name}</p>
                    </div>
                ))}
            </div>

            <div className='window-container'>
                <AnimatePresence>
                    {projectsDesktop?.windows
                        .filter(window => window.isOpened)
                        .map(window => {
                            const folder = folders.find(folder => folder.id === window.id);

                            if (!folder) return null;

                            const SelectedContent = folderContents[folder.name];

                            if (!SelectedContent) return null;

                            return (
                                <SelectedContent 
                                    key={window.id} 
                                    folderId={folder.id} 
                                    folderName={folder.name} 
                                    closeFolder={closeFolder}
                                    position={window.position}
                                    size={window.size}
                                    onPositionChange={(position) => updatePosition(window.id, position)}
                                    onSizeChange={(size) => updateSize(window.id, size)}
                                    localZIndex={window.zIndex}
                                    bringToFront={() => bringToFront(window.id)}
                                    isShaking={shakeFolder === window.id}
                                />
                            );
                    })}
                </AnimatePresence>
            </div>

        </div>
    )
}