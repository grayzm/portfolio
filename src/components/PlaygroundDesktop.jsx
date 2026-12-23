import React from 'react';
import { useSoundFX } from './useSoundFX.jsx';
import { motion, AnimatePresence } from 'motion/react';
import Window from '../components/Window.jsx';
import { useDesktop } from './DesktopContext.jsx'

import { FileCode, FolderClosed } from 'lucide-react';
import daduckIcon from '../assets/icons/daduck-icon.png';

export default function PlaygroundDesktop() {
    const { desktops, openLinkedWindow, closeWindow, bringWindowToFront, updateWindow } = useDesktop();

    const playgroundDesktop = desktops.find(desktop => desktop.id === 'playground');


    const sounds = useSoundFX();

    const projects = [
        {
            id: 'daduck',
            name: 'da-duck',
            src: 'https://grayzm.github.io/Da-duck/',
            title: 'Da-duck word guess game',
            iconType: 'img',
            icon: daduckIcon,
        },
    ];

    const openFolder = (project) => {
        const existingWindow = playgroundDesktop?.windows.find(window => window.id === project.id);
    
        if (existingWindow?.isOpened) {
          bringToFront(project.id);
          triggerShake(project.id);
          return;
        }
    
        sounds.playClick();
        openLinkedWindow('playground', project.id);
      };
    
      const closeFolder = (windowId) => {
        closeWindow('playground', windowId);
      };
    
      const bringToFront = (windowId) => {
        bringWindowToFront('playground', windowId);
      };
    
      const updatePosition = (windowId, position) => {
        updateWindow('playground', windowId, { position });
      };
    
      const updateSize = (windowId, size) => {
        updateWindow('playground', windowId, { size });
      };
    
      const [shakeFolder, setShakeFolder] = React.useState(null);
      function triggerShake(windowId) {
        const isOpened = playgroundDesktop?.windows.some(window => window.id === windowId && window.isOpened);
    
        if (!isOpened) return
    
        setShakeFolder(windowId);
    
        setTimeout(() => {
            setShakeFolder(null)
        }, 400);
      }

    return (
        <div className='playground-desktop'>
            <div className='folder-container'>
                {projects.map((folder) => (
                    <div 
                        className='hover-container'
                        key={folder.id}
                        onClick={() => {
                            openFolder(folder);
                        }}
                    >
                        <div className='flex flex-column' style={{ height: '56px', justifyContent: 'center' }}>
                            {folder.iconType === 'img' ? (
                                    <img src={folder.icon} alt={folder.title}></img>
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
                    {playgroundDesktop?.windows
                        .filter(window => window.isOpened)
                        .map(window => {
                            const project = projects.find(project => project.id === window.id);

                            if (!project) return null;

                        return (
                            <Window 
                                key={window.id}
                                title={project.name}
                                onClose={() => {
                                    closeFolder(window.id);
                                    sounds.playClick();
                                }}
                                position={window.position}
                                size={window.size}
                                onPositionChange={(position) => updatePosition(window.id, position)}
                                onSizeChange={(size) => updateSize(window.id, size)}
                                localZIndex={window.zIndex}
                                bringToFront={() => bringToFront(window.id)}
                                isShaking={shakeFolder === window.id}
                            >
                                <iframe className='full' src={project.src} title={project.title}></iframe>
                            </Window>
                        );
                    })}
                </AnimatePresence>
            </div>
        </div>
    )
}