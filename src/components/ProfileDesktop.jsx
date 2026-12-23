import React from 'react';
import '../styles/ProfileDesktop.css';
import { useTheme } from './Theme.jsx';
import { useSoundFX } from './useSoundFX.jsx';
import { useDesktop } from './DesktopContext.jsx';
import { motion, AnimatePresence } from 'motion/react';
import Window from '../components/Window.jsx';

import { FolderIcon } from '@heroicons/react/24/outline';
import { FolderClosed } from 'lucide-react';
import { FileText } from 'lucide-react';

import emailIcon from '../assets/icons/email.png';
import linkedInIcon from '../assets/icons/linkedin.png';
import instagramIcon from '../assets/icons/instagram.png';
import soundCloudIcon from '../assets/icons/soundcloud.png';
import emailIconDark from '../assets/icons/email-dark.png';
import linkedInIconDark from '../assets/icons/linkedin-dark.png';
import githubIcon from '../assets/icons/github.png';
import githubIconDark from '../assets/icons/github-dark.png';
import instagramIconDark from '../assets/icons/instagram-dark.png';
import soundCloudIconDark from '../assets/icons/soundcloud-dark.png';

export default function ProfileDesktop() {
  const { desktops, openLinkedWindow, closeWindow, bringWindowToFront, updateWindow } = useDesktop();

  const profileDesktop = desktops.find(desktop => desktop.id === 'profile');

  const sounds = useSoundFX();

  const folderContents = {
    about: AboutContents,
    'education-awards-honors': EducationContents,
    tools: ToolsContents,
    interests: InterestsContents,
    'contact-socials': ContactContents,
  };

  const folders = [
    { 
      id: 'about', 
      name: 'about', 
      type: 'file', 
    },
    { 
      id: 'edu', 
      name: 'education-awards-honors', 
      type: 'file', 
    },
    { 
      id: 'tools', 
      name: 'tools', 
      type: 'file', 
    },
    { 
      id: 'interests', 
      name: 'interests', 
      type: 'file', 
    },
    { 
      id: 'contacts', 
      name: 'contact-socials', 
      type: 'folder', 
    },
  ];

  const openFolder = (folder) => {
    const existingWindow = profileDesktop?.windows.find(window => window.id === folder.id);

    if (existingWindow?.isOpened) {
      bringToFront('profile', folder.id);
      triggerShake(folder.id);
      return;
    }

    sounds.playClick();
    openLinkedWindow('profile', folder.id);
  };

  const closeFolder = (windowId) => {
    closeWindow('profile', windowId);
  };

  const bringToFront = (windowId) => {
    bringWindowToFront('profile', windowId);
  };

  const updatePosition = (windowId, position) => {
    updateWindow('profile', windowId, { position });
  };

  const updateSize = (windowId, size) => {
    updateWindow('profile', windowId, { size });
  };

  const [shakeFolder, setShakeFolder] = React.useState(null);
  function triggerShake(windowId) {
    const isOpened = profileDesktop?.windows.some(window => window.id === windowId && window.isOpened);

    if (!isOpened) return

    setShakeFolder(windowId);

    setTimeout(() => {
        setShakeFolder(null)
    }, 400);
  }

  return (
    <div className='profile-desktop'>
      <div className='folder-container'>
        {folders.map((folder) => (
          <div
            className='hover-container'
            key={folder.id}
            onClick={() => {
              openFolder(folder);
            }}
          >
            {folder.type === 'file' ? (
              <FileText className='folder-icon' size={56} strokeWidth={0.8} />
            ) : (
              <FolderClosed className='folder-icon' size={56} strokeWidth={0.8} />
            )}
            <p>{folder.name}</p>
          </div>
        ))}
      </div>

      <div className='window-container'>
        <AnimatePresence>
          {profileDesktop?.windows
            .filter(window => window.isOpened)
            .map(window => {
              const folder = folders.find(folder => folder.id === window.id);

              if (!folder) return null;

              const SelectedContent = folderContents[folder.name];

              if (!SelectedContent) return null;

              return (
                <Window 
                  key={window.id}
                  title={folder.name}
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
                  <SelectedContent />
                </Window>
              );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}

function AboutContents() {
  return (
    <div className='full p-4 hidden title-bg'>
      <div className='scroll-container flex-column g-10 p-10 text-bg border'>
        <h1>Graciella Michelle S</h1>
        <p>
          My creative journey began in fashion design before expanding into app
          development and UI/UX design. Along the way, I discovered game
          development, which sparked a growing interest in creating interactive
          experiences and eventually led me to frontend development.
          <br></br>
          <br></br>Today, I aspire to become a designer-developer hybrid who can
          shape both the vision and implementation of digital products. I enjoy
          building purposeful experiences that feel playful, immersive, and
          intentional that leaves a lasting impression.
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>
          <br></br>Though, above all, I've always wanted to be a music composer/producer :)
        </p>
      </div>
    </div>
  );
}

function EducationContents() {
  const educationList = [
    {
      name: 'Universitas Ciputra',
      year: '2020-2024',
      desc: 'Bachelor in Fashion Design & Business',
    },
    {
      name: 'Indonesian International Student Mobility Awards (IISMA)',
      year: '2023',
      desc: 'Fully funded study-abroad scholarship program from the Indonesian government',
    },
    {
      name: 'Hanyang University',
      // year: '2023',
      desc: 'Digital Marketing Nano-degree',
    },
    {
      name: 'Apple Developer Academy',
      year: '2025',
      desc: '9-month app development journey',
    },
  ];
  return (
    <div className='full p-4 hidden title-bg'>
      <div className='scroll-container flex-column g-16 p-10 text-bg border'>
        {educationList.map((list, index) => (
          <div className='flex-column g-4' key={index}>
            <h2>{list.year}</h2>
            <p>
              <b>{'>'} {list.name}</b>
              <br></br>
              {list.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function ToolsContents() {
  const toolList = [
    { category: 'Design', tools: ['Figma', 'Framer', 'AI', 'PS', 'Fresco'] },
    { category: 'Frontend', tools: ['SwiftUI', 'HTML', 'CSS', 'JS', 'React'] },
    { category: 'Game', tools: ['Blender', 'Aseprite', 'Unity', 'Godot', 'Logic Pro'] },
    { category: 'Development', tools: ['Git', 'GitHub', 'VS Code', 'Xcode'] },
  ];

  return (
    <div className='full p-4 hidden title-bg'>
      <div className='scroll-container flex-column g-16 p-10 text-bg border'>
        {toolList.map((category, index) => (
          <div className='flex-column g-4' key={index}>
            <h2>{category.category}</h2>
            <div className='flex wrap g-6' key={index}>
              {category.tools.map((tool, index) => (
                <div className='toolList-tools' key={index}>
                  <p>{tool}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function InterestsContents() {
  return (
    <div className='full p-4 hidden title-bg'>
      <div className='scroll-container p-10 text-bg border'>
        <p>
          <strong>Music</strong> has always been something I hold dear. I
          find myself playing the piano when I feel emotional or in need to let something out. I've only
          recently started exploring DAWs, but you can check out whatever I've wrote <a href='https://soundcloud.com/graciella-782512333' target='_blank' id='mySoundCloud'>here.</a> or click on the CD icon on the top right panel.
          <br></br>
          <br></br>I wouldn't say I'm obsessed, but my gallery is quite filled
          with <strong>photos</strong> of the sky; mostly the moon. You'll be able to view
          the photos in my gallery located in the documentations desktop.
          <br></br>
          <br></br>Other than that, I enjoy playing <strong>games</strong> with my
          close friends on the weekends. I especially enjoy friendslop and cozy games :D
        </p>
      </div>
    </div>
  );
}

function ContactContents() {
  const { theme } = useTheme();
  const sounds = useSoundFX();
  const socialsList = [
    { name: 'email', imgLight: emailIcon, imgDark: emailIconDark, link: 'mailto:graciellams38@gmail.com' },
    { name: 'instagram', imgLight: instagramIcon, imgDark: instagramIconDark, link: 'https://www.instagram.com/graciella.michelle_/' },
    { name: 'gitHub', imgLight: githubIcon, imgDark: githubIconDark, link: 'https://github.com/grayzm' },
    { name: 'sound cloud', imgLight: soundCloudIcon, imgDark: soundCloudIconDark, link: 'https://soundcloud.com/graciella-782512333' },
    { name: 'linkedIn', imgLight: linkedInIcon, imgDark: linkedInIconDark, link: 'https://www.linkedin.com/in/graciella-michelle/' },
  ];

  return (
    <div className='full p-4 hidden flex title-bg'>
      <div className='scroll-container-x p-10 text-bg border'>
        {socialsList.map((item, index) => (
          <div className='socials-list' key={index} onClick={() => sounds.playClick()}>
            <a href={item.link}>
              <img
                src={theme === 'dark' ? item.imgDark : item.imgLight}
                alt={item.imgLight}
              ></img>
            </a>
            <p>{item.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
