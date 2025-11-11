import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Users, FileText, MessageSquare, BarChart3, Shield } from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [stats, setStats] = useState({
    totalUsers: 0,
    totalContent: 0,
    totalDiscussions: 0,
    totalQuizzes: 0
  });

  useEffect(() => {
    // Placeholder for Firebase data fetching
    // const fetchStats = async () => {
    //   const usersSnapshot = await getDocs(collection(db, 'users'));
    //   const contentSnapshot = await getDocs(collection(db, 'educationalContent'));
    //   const discussionsSnapshot = await getDocs(collection(db, 'discussionThreads'));
    //   const quizzesSnapshot = await getDocs(collection(db, 'quizzes'));
    //
    //   setStats({
    //     totalUsers: usersSnapshot.size,
    //     totalContent: contentSnapshot.size,
    //     totalDiscussions: discussionsSnapshot.size,
    //     totalQuizzes: quizzesSnapshot.size
    //   });
    // };
    // fetchStats();

    // Mock data
    setStats({
      totalUsers: 1250,
      totalContent: 45,
      totalDiscussions: 89,
      totalQuizzes: 12
    });
  }, []);

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'users', label: 'Users', icon: Users },
    { id: 'content', label: 'Content', icon: FileText },
    { id: 'discussions', label: 'Discussions', icon: MessageSquare },
  ];

  const roles = ['Admin', 'Educator', 'Citizen', 'Legal Expert'];

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <Users className="w-8 h-8 text-saffron mb-4" />
              <h3 className="text-2xl font-bold text-gray-800">{stats.totalUsers}</h3>
              <p className="text-gray-600">Total Users</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <FileText className="w-8 h-8 text-green mb-4" />
              <h3 className="text-2xl font-bold text-gray-800">{stats.totalContent}</h3>
              <p className="text-gray-600">Educational Content</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <MessageSquare className="w-8 h-8 text-blue-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800">{stats.totalDiscussions}</h3>
              <p className="text-gray-600">Discussion Threads</p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <Shield className="w-8 h-8 text-purple-600 mb-4" />
              <h3 className="text-2xl font-bold text-gray-800">{stats.totalQuizzes}</h3>
              <p className="text-gray-600">Active Quizzes</p>
            </motion.div>
          </div>
        );

      case 'users':
        return (
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">User Management</h2>
            <div className="space-y-4">
              {roles.map(role => (
                <div key={role} className="flex justify-between items-center p-4 border border-gray-200 rounded-lg">
                  <div>
                    <h3 className="font-semibold text-gray-800">{role}</h3>
                    <p className="text-sm text-gray-600">Role-based access control</p>
                  </div>
                  <button className="bg-saffron text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors">
                    Manage
                  </button>
                </div>
              ))}
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Firebase Authentication and role-based access will be implemented here.
            </p>
          </div>
        );

      case 'content':
        return (
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Content Management</h2>
            <div className="space-y-4">
              <button className="w-full bg-green text-white py-3 rounded-lg hover:bg-green-700 transition-colors">
                Add New Article
              </button>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors">
                Upload Video
              </button>
              <button className="w-full bg-purple-600 text-white py-3 rounded-lg hover:bg-purple-700 transition-colors">
                Create Infographic
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Firestore integration will enable content CRUD operations.
            </p>
          </div>
        );

      case 'discussions':
        return (
          <div className="bg-white p-6 rounded-lg shadow-lg">
            <h2 className="text-2xl font-bold mb-6 text-gray-800">Discussion Moderation</h2>
            <div className="space-y-4">
              <div className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-semibold text-gray-800">Recent Threads</h3>
                <p className="text-sm text-gray-600">Monitor and moderate discussion threads</p>
              </div>
              <div className="p-4 border border-gray-200 rounded-lg">
                <h3 className="font-semibold text-gray-800">Reported Content</h3>
                <p className="text-sm text-gray-600">Review flagged discussions and replies</p>
              </div>
            </div>
            <p className="text-sm text-gray-500 mt-4">
              Real-time moderation tools will be available with Firebase.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-6">Admin Dashboard</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Manage users, content, and discussions with role-based administrative controls.
          </p>
        </motion.div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center mb-8">
          {tabs.map(tab => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-3 mx-2 rounded-lg font-semibold transition-colors ${
                  activeTab === tab.id
                    ? 'bg-saffron text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100'
                }`}
              >
                <Icon className="w-5 h-5 mr-2" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Tab Content */}
        {renderTabContent()}
      </div>
    </div>
  );
};

export default AdminDashboard;