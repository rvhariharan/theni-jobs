import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import JobDetail from './pages/JobDetail';

const MyJobs = () => <div className="p-4 text-center mt-10">My Jobs</div>;
const Messages = () => <div className="p-4 text-center mt-10">Messages</div>;
const Profile = () => <div className="p-4 text-center mt-10">Profile</div>;

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/job/:id" element={<JobDetail />} />
          <Route path="/my-jobs" element={<MyJobs />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/messages" element={<Messages />} />
          <Route path="/profile" element={<Profile />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;