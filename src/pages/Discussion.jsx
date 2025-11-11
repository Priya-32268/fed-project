import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, ThumbsUp, Reply, Send } from 'lucide-react';

const Discussion = () => {
  const [threads, setThreads] = useState([]);
  const [newThread, setNewThread] = useState('');
  const [replyText, setReplyText] = useState('');
  const [activeThread, setActiveThread] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Placeholder for Firestore fetch
    // const fetchThreads = async () => {
    //   const threadsRef = collection(db, 'discussionThreads');
    //   const snapshot = await getDocs(threadsRef);
    //   const threadsData = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
    //   setThreads(threadsData);
    //   setLoading(false);
    // };
    // fetchThreads();

    // Mock data
    setTimeout(() => {
      setThreads([
        {
          id: 1,
          title: 'Understanding Article 19: Freedom of Speech',
          content: 'Can someone explain the reasonable restrictions on freedom of speech?',
          author: 'Constitution Learner',
          timestamp: new Date('2024-01-15T10:30:00'),
          likes: 12,
          replies: [
            {
              id: 1,
              content: 'Article 19(2) allows restrictions for defamation, incitement to violence, etc.',
              author: 'Legal Expert',
              timestamp: new Date('2024-01-15T11:00:00'),
              likes: 5
            }
          ]
        },
        {
          id: 2,
          title: 'Fundamental Duties vs Fundamental Rights',
          content: 'How do fundamental duties complement fundamental rights?',
          author: 'Student',
          timestamp: new Date('2024-01-16T14:20:00'),
          likes: 8,
          replies: []
        }
      ]);
      setLoading(false);
    }, 1000);
  }, []);

  const handleCreateThread = () => {
    if (newThread.trim()) {
      // Placeholder for Firestore add
      // await addDoc(collection(db, 'discussionThreads'), {
      //   title: 'New Thread',
      //   content: newThread,
      //   author: currentUser.displayName,
      //   timestamp: new Date(),
      //   likes: 0,
      //   replies: []
      // });

      const thread = {
        id: Date.now(),
        title: 'New Discussion Thread',
        content: newThread,
        author: 'Current User',
        timestamp: new Date(),
        likes: 0,
        replies: []
      };
      setThreads([thread, ...threads]);
      setNewThread('');
    }
  };

  const handleLike = (threadId) => {
    // Placeholder for Firestore update
    // const threadRef = doc(db, 'discussionThreads', threadId);
    // await updateDoc(threadRef, { likes: increment(1) });

    setThreads(threads.map(thread =>
      thread.id === threadId
        ? { ...thread, likes: thread.likes + 1 }
        : thread
    ));
  };

  const handleReply = (threadId) => {
    if (replyText.trim()) {
      // Placeholder for Firestore add to subcollection
      // await addDoc(collection(db, `discussionThreads/${threadId}/replies`), {
      //   content: replyText,
      //   author: currentUser.displayName,
      //   timestamp: new Date(),
      //   likes: 0
      // });

      const reply = {
        id: Date.now(),
        content: replyText,
        author: 'Current User',
        timestamp: new Date(),
        likes: 0
      };

      setThreads(threads.map(thread =>
        thread.id === threadId
          ? { ...thread, replies: [...thread.replies, reply] }
          : thread
      ));
      setReplyText('');
      setActiveThread(null);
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
      <div className="container mx-auto px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl font-bold text-gray-800 mb-6">Discussion Forum</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Engage with fellow learners in discussions about constitutional matters,
            share insights, and learn together.
          </p>
        </motion.div>

        {/* Create New Thread */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="bg-white p-6 rounded-lg shadow-lg mb-8"
        >
          <h2 className="text-xl font-semibold mb-4 text-gray-800">Start a Discussion</h2>
          <textarea
            value={newThread}
            onChange={(e) => setNewThread(e.target.value)}
            placeholder="Share your thoughts about the Constitution..."
            className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-saffron"
            rows="4"
          />
          <button
            onClick={handleCreateThread}
            className="mt-4 bg-green text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center"
          >
            <Send className="w-4 h-4 mr-2" />
            Post Thread
          </button>
        </motion.div>

        {/* Discussion Threads */}
        <div className="space-y-6">
          {threads.map((thread, index) => (
            <motion.div
              key={thread.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white p-6 rounded-lg shadow-lg"
            >
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-2">{thread.title}</h3>
                  <p className="text-gray-600 mb-2">{thread.content}</p>
                  <div className="text-sm text-gray-500">
                    By {thread.author} • {thread.timestamp.toLocaleDateString()}
                  </div>
                </div>
                <button
                  onClick={() => handleLike(thread.id)}
                  className="flex items-center text-gray-500 hover:text-saffron transition-colors"
                >
                  <ThumbsUp className="w-4 h-4 mr-1" />
                  {thread.likes}
                </button>
              </div>

              {/* Replies */}
              {thread.replies.length > 0 && (
                <div className="border-t pt-4 mt-4">
                  <h4 className="font-semibold text-gray-800 mb-3">Replies ({thread.replies.length})</h4>
                  {thread.replies.map(reply => (
                    <div key={reply.id} className="bg-gray-50 p-3 rounded-lg mb-3">
                      <p className="text-gray-700 mb-1">{reply.content}</p>
                      <div className="text-xs text-gray-500">
                        {reply.author} • {reply.timestamp.toLocaleDateString()}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Reply Form */}
              {activeThread === thread.id ? (
                <div className="border-t pt-4 mt-4">
                  <textarea
                    value={replyText}
                    onChange={(e) => setReplyText(e.target.value)}
                    placeholder="Write your reply..."
                    className="w-full p-3 border border-gray-300 rounded-lg resize-none focus:outline-none focus:ring-2 focus:ring-saffron"
                    rows="3"
                  />
                  <div className="flex space-x-2 mt-2">
                    <button
                      onClick={() => handleReply(thread.id)}
                      className="bg-saffron text-white px-4 py-2 rounded hover:bg-orange-600 transition-colors"
                    >
                      Reply
                    </button>
                    <button
                      onClick={() => setActiveThread(null)}
                      className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400 transition-colors"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setActiveThread(thread.id)}
                  className="flex items-center text-saffron hover:text-orange-600 transition-colors mt-4"
                >
                  <Reply className="w-4 h-4 mr-2" />
                  Reply
                </button>
              )}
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
            Firebase integration will enable real-time discussions and user authentication.
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Discussion;