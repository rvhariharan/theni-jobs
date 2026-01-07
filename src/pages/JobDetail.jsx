// src/pages/JobDetail.jsx
import { useParams, useNavigate } from 'react-router-dom';
import { jobsData } from '../data';
import { FaBookmark, FaRegBookmark, FaExternalLinkAlt, FaMapMarkerAlt } from 'react-icons/fa';

const JobDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // URL ID vechu data edukrom
  const job = jobsData.find((j) => j.id === parseInt(id));

  if (!job) return <div className="p-10 text-center text-gray-500">Job not found!</div>;

  return (
    // pb-24: Idhu romba mukkiyam! Keela irukura Navigation Bar content-a maraikama iruka.
    <div className="bg-white min-h-screen pb-24 relative">
      
      {/* Top Header Section - Sticky */}
      <div className="px-4 py-3 flex items-center border-b sticky top-0 bg-white z-10 shadow-sm">
        <button 
          onClick={() => navigate(-1)} 
          className="p-2 mr-2 rounded-full hover:bg-gray-100 transition"
        >
          <span className="text-xl text-gray-600">←</span>
        </button>
        <span className="font-bold text-lg text-gray-800">Job Details</span>
      </div>

      <div className="p-5">
        {/* Job Title & Company */}
        <h1 className="text-2xl font-bold text-gray-900 leading-tight">{job.title}</h1>
        <p className="text-purple-700 font-semibold text-lg mt-2">{job.company}</p>
        
        <div className="flex items-center text-gray-500 text-sm mt-1">
          <FaMapMarkerAlt className="mr-1" />
          {job.location}
        </div>

        {/* Tags (Salary, Type) */}
        <div className="flex flex-wrap gap-2 mt-4">
            <span className="bg-purple-50 text-purple-700 px-3 py-1 rounded-md text-sm font-semibold border border-purple-100">
              {job.type}
            </span>
            <span className="bg-green-50 text-green-700 px-3 py-1 rounded-md text-sm font-semibold border border-green-100">
              {job.salary}
            </span>
        </div>

        {/* Profile Insights */}
        <div className="mt-8 border-t border-gray-100 pt-6">
          <h3 className="font-bold text-lg mb-3 text-gray-900">Profile insights</h3>
          
          {/* Skills */}
          <div className="mb-4">
            <p className="text-xs font-bold uppercase text-gray-500 mb-2 tracking-wide">Skills</p>
            <div className="flex flex-wrap gap-2">
              {job.skills.map(skill => (
                <span key={skill} className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium hover:bg-gray-200 transition">
                  {skill}
                </span>
              ))}
            </div>
          </div>
          
          {/* Education */}
          <div>
            <p className="text-xs font-bold uppercase text-gray-500 mb-2 tracking-wide">Education</p>
            <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium inline-block">
              {job.education}
            </span>
          </div>
        </div>

        {/* Full Description Section */}
        <div className="mt-8 border-t border-gray-100 pt-6">
          <h3 className="font-bold text-lg mb-3 text-gray-900">Full job description</h3>
          
          <div className="text-gray-700 leading-relaxed text-sm space-y-4">
            <p>{job.description}</p>
            
            <div>
              <h4 className="font-bold text-gray-900 mb-2">Key Roles & Responsibilities:</h4>
              <ul className="list-disc ml-5 space-y-2 marker:text-purple-500">
                {job.responsibilities.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </div>
          </div>

          {/* Apply Button Section - Inside the flow */}
          <div className="mt-8 pt-6 border-t border-gray-100 flex gap-3">
            <button className="flex-1 bg-purple-700 text-white font-bold py-3.5 rounded-xl hover:bg-purple-800 active:scale-95 transition-all shadow-lg shadow-purple-100 flex items-center justify-center gap-2">
              Apply Now <FaExternalLinkAlt className="text-sm opacity-80"/>
            </button>
            
            <button className="bg-white text-purple-700 p-3.5 rounded-xl border border-purple-200 hover:bg-purple-50 active:scale-95 transition-all">
                <FaRegBookmark className="text-xl" />
            </button>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default JobDetail;