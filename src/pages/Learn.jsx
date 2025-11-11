import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, FileText, Video, Image } from 'lucide-react';

const Learn = () => {
  const [content, setContent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Placeholder for Firestore fetch
    // const fetchContent = async () => {
    //   const contentRef = collection(db, 'educationalContent');
    //   const snapshot = await getDocs(contentRef);
    //   const contentData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    //   setContent(contentData);
    //   setLoading(false);
    // };
    // fetchContent();

    // Mock data for now
    setTimeout(() => {
      setContent([
        {
          id: 1,
          title: 'The Preamble: Soul of the Constitution',
          type: 'article',
          description: 'Understanding the philosophical foundation of India\'s Constitution',
          content: 'The Preamble serves as the introduction to the Constitution...',
          author: 'Constitutional Expert',
          date: '2024-01-15'
        },
        {
          id: 2,
          title: 'Fundamental Rights Explained',
          type: 'video',
          description: 'A comprehensive video guide to Articles 12-35',
          url: 'https://example.com/video1',
          duration: '15:30',
          author: 'Legal Scholar',
          date: '2024-01-20'
        },
        {
          id: 3,
          title: 'Constitutional Amendments Infographic',
          type: 'infographic',
          description: 'Visual guide to major constitutional amendments',
          imageUrl: 'https://example.com/infographic1',
          author: 'Education Team',
          date: '2024-01-25'
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case 'article': return <FileText className="w-6 h-6" />;
      case 'video': return <Video className="w-6 h-6" />;
      case 'infographic': return <Image className="w-6 h-6" />;
      default: return <BookOpen className="w-6 h-6" />;
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-saffron"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-16">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-6">Learn About the Constitution</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explore comprehensive educational content including articles, videos,
            and infographics to deepen your understanding of India's Constitution.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                <div className="p-2 bg-saffron text-white rounded-lg mr-3">
                  {getIcon(item.type)}
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{item.title}</h3>
                  <p className="text-sm text-gray-500">{item.type.charAt(0).toUpperCase() + item.type.slice(1)}</p>
                </div>
              </div>
              <p className="text-gray-600 mb-4">{item.description}</p>
              <div className="flex justify-between items-center text-sm text-gray-500">
                <span>By {item.author}</span>
                <span>{new Date(item.date).toLocaleDateString()}</span>
              </div>
              <button className="mt-4 w-full bg-green text-white py-2 rounded hover:bg-green-700 transition-colors">
                Read More
              </button>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-600">
            More content will be available once Firebase Firestore is configured.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Learn;