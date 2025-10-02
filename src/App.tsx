import React, { useEffect, useRef, useState } from 'react';
import './App.scss';
interface ListItemModel {
  name: string;
  icon?: string;
  value: string;
}
function App() {
  const [listItems] = useState<ListItemModel[]>([
    { name: 'Education', icon: '🎓', value: 'education' },
    { name: 'Yeeeah, science!', icon: '🛸', value: 'science' },
    { name: 'Art', icon: '🎨', value: 'art' },
    { name: 'Sport', icon: '⚽', value: 'sport' },
    { name: 'Games', icon: '🎮', value: 'games' },
    { name: 'Health', icon: '🧾', value: 'health' },
  ]);

  const [selectedIndex, setSelectedIndex] = useState<number | null>(1);
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => setIsOpen(!isOpen);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const handleSelect = (index: number) => {
    setSelectedIndex(index);
    setIsOpen(false);
  };
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);
  return (
    <div className="App">
      <div className="dropdown" ref={dropdownRef}>
        <button className={`dropdown-toggle ${isOpen ? 'open' : ''}`} onClick={toggleDropdown}>
          {selectedIndex !== null && (
            <>
              <span className="dropdown-text">
                {listItems[selectedIndex].name} {listItems[selectedIndex].icon}
              </span>
              <span className="dropdown-icon">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <polyline points="6 9 12 15 18 9"></polyline>
                </svg>
              </span>
            </>
          )}
        </button>
        
        {isOpen && (
          <ul className="dropdown-menu">
            {listItems.map((item, index) => (
              <li
                key={index}
                className={`dropdown-item ${selectedIndex === index ? 'selected' : ''}`}
                onClick={() => handleSelect(index)}
              >
                <span>{item.name} {item.icon}</span>
                {selectedIndex === index && (
                  <span className="checkmark">
                    ✓
                  </span>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );

}

export default App;
