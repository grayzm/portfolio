import "../styles/Dock.css";
import { useSoundFX } from "./useSoundFX.jsx";
import { useDesktop } from './DesktopContext.jsx';

export default function Dock({ desktopList }) {
  const { currentDesktop, setCurrentDesktop } = useDesktop();
  const sounds = useSoundFX();

  const desktops = desktopList.filter(desktop => !desktop.isLocked);
  const lockedDesktop = desktopList.find(desktop => desktop.id === 'locked');
  const LockedIcon = lockedDesktop?.icon;

  return (
    <div className="dock">
      <div className="navigation-stack">
        {desktops.map((desktop, index) => {
            const isActive = currentDesktop === desktop.id;
            return (
              <div key={index} className='flex g-6' style={{ alignItems: 'center' }}>
                <div
                    className={`nav ${isActive ? 'active' : ''}`}
                    key={index}
                    onClick={() => {
                        if (currentDesktop !== desktop.id) {
                          window.history.pushState(null, '',`#${desktop.id}`);
                          sounds.playTok();
                        }
                        setCurrentDesktop(desktop.id);
                        console.log(`active desktop: ${currentDesktop}`);
                    }}
                >
                    <desktop.icon strokeWidth={1.3} style={{ width: '24px', height: '24px' }} />
                </div>
                <div className='hover-overlay'>
                  <p>{desktop.name}</p>
                </div>
              </div>
            )
        })}
      </div>
      {LockedIcon && (
        <div className='flex g-6' style={{ alignItems: 'center'}}>
          <div 
              className={`nav ${currentDesktop === 'locked' ? 'active' : ''}`} 
              onClick={() => {
                if (currentDesktop !== 'locked') {
                  sounds.playTok();
                }
                setCurrentDesktop(lockedDesktop.id);
                console.log(`active desktop: ${currentDesktop}`);
              }}
          >
            <LockedIcon size={24} strokeWidth={1.3} />
          </div>
          <div className='hover-overlay'>
            <p>?</p>
          </div>
        </div>
      )}
    </div>
  );
}
