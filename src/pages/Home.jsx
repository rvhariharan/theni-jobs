import { jobsData } from '../data';
import JobCard from '../components/JobCard';
import { FaSearch } from 'react-icons/fa';

const Home = () => {
  return (
    <div className="p-4">
      {/* Search Bar */}
      <div className="relative mb-6">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          <FaSearch className="text-gray-400" />
        </div>
        <input
          type="text"
          className="block w-full pl-10 pr-3 py-3 border border-gray-200 rounded-xl leading-5 bg-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all shadow-sm"
          placeholder="Search for jobs, skills, or companies..."
        />
      </div>

      <div>
        <h2 className="text-xl font-bold text-gray-800 mb-4">Recommended for you</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {jobsData.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Home;