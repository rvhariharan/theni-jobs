import { Link } from 'react-router-dom';
import { FaMapMarkerAlt, FaRegClock } from 'react-icons/fa';

const JobCard = ({ job }) => {
  return (
    <Link to={`/job/${job.id}`} className="block group">
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-transparent hover:border-purple-200 hover:shadow-md transition-all duration-200 h-full flex flex-col relative overflow-hidden">

        {job.id === 1 && (
            <span className="absolute top-0 right-0 bg-red-500 text-white text-[10px] font-bold px-2 py-1 rounded-bl-lg uppercase tracking-wider">
            New
            </span>
        )}

        <div className="flex-1">
          <h2 className="text-lg font-bold text-gray-800 leading-tight group-hover:text-purple-700 transition-colors line-clamp-2">
            {job.title}
          </h2>
          <p className="text-purple-600 font-medium mt-1">{job.company}</p>
          
          <div className="flex items-center text-gray-500 text-sm mt-3 space-x-3">
            <div className="flex items-center">
              <FaMapMarkerAlt className="mr-1 text-gray-400" />
              <span className="truncate">{job.location}</span>
            </div>
            <div className="flex items-center">
              <FaRegClock className="mr-1 text-gray-400" />
              <span>{job.type}</span>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            {job.skills.slice(0, 3).map(skill => (
              <span key={skill} className="bg-purple-50 text-purple-700 px-2.5 py-1 rounded-md text-xs font-semibold">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div className="mt-4 pt-4 border-t border-gray-100 flex justify-between items-center">
          <p className="font-bold text-gray-900">{job.salary}</p>
          <span className="text-purple-600 text-sm font-medium group-hover:underline">
            View Details →
          </span>
        </div>
      </div>
    </Link>
  );
};

export default JobCard;