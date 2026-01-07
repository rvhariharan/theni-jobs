import BottomTabs from './BottomTabs';

const Layout = ({ children }) => {
const userName = "Hariharan";
  return (
    <div className="min-h-screen bg-gray-50 pb-16"> 
      <header className="bg-white p-4 shadow-sm sticky top-0 z-10 flex justify-between items-center">
        <h1 className="text-2xl font-extrabold text-purple-700 tracking-tight">Jobs</h1>
        <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center text-purple-700 font-bold">
            <img src={`https://ui-avatars.com/api/%20?name=${userName}&background=6266f1&colorfff&size=80&bold=true`} alt="logo" />
        </div>
      </header>
      <main className="max-w-screen-md mx-auto">
        {children}
      </main>
      <BottomTabs />
    </div>
  );
};

export default Layout;