import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaBriefcase, FaCommentDots, FaUser } from 'react-icons/fa';

const BottomTabs = () => {
  const location = useLocation();

  const tabs = [
    { path: '/', icon: FaHome, label: 'Home' },
    { path: '/my-jobs', icon: FaBriefcase, label: 'My Jobs' },
    { path: '/messages', icon: FaCommentDots, label: 'Messages' },
    { path: '/profile', icon: FaUser, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 py-2 flex justify-around items-center shadow-[0_-2px_10px_rgba(0,0,0,0.05)] z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = location.pathname === tab.path;
        return (
          <Link to={tab.path} key={tab.label} className="flex flex-col items-center w-full">
            <Icon className={`text-2xl ${isActive ? 'text-purple-700' : 'text-gray-400'}`} />
            <span className={`text-xs mt-1 ${isActive ? 'text-purple-700 font-medium' : 'text-gray-500'}`}>
              {tab.label}
            </span>
          </Link>
        );
      })}
    </div>
  );
};

export default BottomTabs;