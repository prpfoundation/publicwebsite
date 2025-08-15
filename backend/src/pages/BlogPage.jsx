import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Calendar, User, Tag, Search, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BlogPage = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'All Posts', count: 8 },
    { id: 'legal', name: 'Legal Victories', count: 2 },
    { id: 'stories', name: 'Family Stories', count: 3 },
    { id: 'updates', name: 'Updates', count: 3 }
  ];

  const blogPosts = [
    {
      id: 1,
      title: 'Landmark Bail Granted for 12 Prisoners in Lahore',
      excerpt: 'A major victory in court today as our legal team secured bail for 12 individuals unjustly detained since last year.',
      content: 'Full article content would go here...',
      date: '2024-07-20',
      author: 'PRP Legal Team',
      category: 'legal',
      readTime: '5 min read',
      image: 'A courthouse with a gavel in the foreground',
      featured: true
    },
    {
      id: 2,
      title: 'A Look Inside: The Families Left Behind in Karachi',
      excerpt: 'We share the heart-wrenching stories of the families separated from their loved ones, struggling to make ends meet.',
      content: 'Full article content would go here...',
      date: '2024-07-18',
      author: 'A. Khan',
      category: 'stories',
      readTime: '4 min read',
      image: 'A black and white photo of a family portrait with one member missing',
      featured: false
    },
    {
      id: 3,
      title: 'Call to Action: Urgent Support Needed for Winter Drive',
      excerpt: 'Our funds are running low as we take on more cases. Learn how you can help us continue the fight.',
      content: 'Full article content would go here...',
      date: '2024-07-15',
      author: 'PRP Staff',
      category: 'updates',
      readTime: '3 min read',
      image: 'A donation box with hands putting money in it, text says "Winter Drive"',
      featured: false
    },
    {
      id: 4,
      title: 'The Story of Amir: A Student Who Lost a Year',
      excerpt: 'Amir was a promising university student before his arrest. He shares his story of resilience and hope after his release.',
      content: 'Full article content would go here...',
      date: '2024-07-12',
      author: 'Fatima Iqbal',
      category: 'stories',
      readTime: '6 min read',
      image: 'A young man looking out of a window thoughtfully',
      featured: false
    },
    {
      id: 5,
      title: 'Understanding the Legal Challenges We Face',
      excerpt: 'Our lead counsel breaks down the complex legal hurdles and draconian laws being used against political prisoners.',
      content: 'Full article content would go here...',
      date: '2024-07-10',
      author: 'Ahmed Ali Khan',
      category: 'legal',
      readTime: '7 min read',
      image: 'A law book open on a desk with a pair of glasses on top',
      featured: false
    },
    {
      id: 6,
      title: 'PRP Launches Family Support Network',
      excerpt: 'We are proud to announce the launch of a new network to provide counseling and support to the families of the incarcerated.',
      content: 'Full article content would go here...',
      date: '2024-07-08',
      author: 'PRP Staff',
      category: 'updates',
      readTime: '4 min read',
      image: 'A group of people sitting in a circle, supporting each other',
      featured: false
    },
    {
      id: 7,
      title: 'A Mother\'s Plea: The Story of Mrs. Jabeen',
      excerpt: 'Mrs. Jabeen has not seen her son in over a year. She shares her story of pain, perseverance, and unwavering hope.',
      content: 'Full article content would go here...',
      date: '2024-07-05',
      author: 'A. Khan',
      category: 'stories',
      readTime: '5 min read',
      image: 'An older woman holding a framed photo of her son',
      featured: false
    },
    {
      id: 8,
      title: 'International Human Rights Groups Raise Alarm',
      excerpt: 'Major international human rights organizations have started to condemn the arrests and demand fair trials.',
      content: 'Full article content would go here...',
      date: '2024-07-02',
      author: 'Dr. Zoya Rehman',
      category: 'updates',
      readTime: '5 min read',
      image: 'The logos of several international human rights organizations',
      featured: false
    }
  ];

  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = selectedCategory === 'all' || post.category === selectedCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         post.excerpt.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = filteredPosts.filter(post => !post.featured);

  return (
    <>
      <Helmet>
        <title>Blog - PRP</title>
        <meta name="description" content="Read the latest legal updates, family stories, and news from PRP's fight for justice for the prisoners of 9th May." />
      </Helmet>

      {/* Hero Section */}
      <section className="relative py-20 bg-gradient-to-r from-red-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center text-white"
          >
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Chronicles of Justice</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              Stories from the front lines of our fight for freedom and human rights in Pakistan.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12"
        >
          <div className="flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="relative flex-1 max-w-md">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search articles..."
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {categories.map(category => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category.id
                      ? 'bg-red-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category.name} ({category.count})
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Featured Post */}
        {featuredPost && selectedCategory === 'all' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-16"
          >
            <div className="bg-white rounded-xl shadow-lg overflow-hidden">
              <div className="md:flex">
                <div className="md:w-1/2">
                  <img  className="w-full h-64 md:h-full object-cover" alt={featuredPost.title} src="https://images.unsplash.com/photo-1686643184179-e4b65e15022e" />
                </div>
                <div className="md:w-1/2 p-8">
                  <div className="flex items-center mb-4">
                    <span className="bg-red-100 text-red-800 text-xs font-medium px-3 py-1 rounded-full">
                      Featured
                    </span>
                    <span className="bg-blue-100 text-blue-800 text-xs font-medium px-3 py-1 rounded-full ml-2 capitalize">
                      {featuredPost.category}
                    </span>
                  </div>
                  <h2 className="text-3xl font-bold text-gray-900 mb-4">{featuredPost.title}</h2>
                  <p className="text-gray-600 mb-6">{featuredPost.excerpt}</p>
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center text-sm text-gray-500">
                      <User className="w-4 h-4 mr-1" /><span className="mr-4">{featuredPost.author}</span>
                      <Calendar className="w-4 h-4 mr-1" /><span className="mr-4">{new Date(featuredPost.date).toLocaleDateString()}</span>
                      <span>{featuredPost.readTime}</span>
                    </div>
                  </div>
                  <Button className="bg-red-600 hover:bg-red-700">Read Full Article <ArrowRight className="w-4 h-4 ml-2" /></Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Blog Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {regularPosts.map((post, index) => (
            <motion.article
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white rounded-xl shadow-lg overflow-hidden card-hover"
            >
              <img  className="w-full h-48 object-cover" alt={post.title} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
              <div className="p-6">
                <div className="flex items-center mb-3">
                  <span className={`text-xs font-medium px-2.5 py-0.5 rounded capitalize ${
                    post.category === 'legal' ? 'bg-red-100 text-red-800' :
                    post.category === 'stories' ? 'bg-blue-100 text-blue-800' :
                    'bg-red-100 text-red-800'
                  }`}><Tag className="w-3 h-3 mr-1 inline" />{post.category}</span>
                  <span className="text-gray-500 text-xs ml-auto">{post.readTime}</span>
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3 line-clamp-2">{post.title}</h3>
                <p className="text-gray-600 mb-4 line-clamp-3">{post.excerpt}</p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-gray-500">
                    <User className="w-4 h-4 mr-1" /><span className="mr-3">{post.author}</span>
                    <Calendar className="w-4 h-4 mr-1" /><span>{new Date(post.date).toLocaleDateString()}</span>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4 border-red-600 text-red-600 hover:bg-red-600 hover:text-white">Read More<ArrowRight className="w-4 h-4 ml-2" /></Button>
              </div>
            </motion.article>
          ))}
        </div>

        {filteredPosts.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            <div className="text-gray-400 mb-4"><Search className="w-16 h-16 mx-auto" /></div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria</p>
          </motion.div>
        )}

        {filteredPosts.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mt-12">
            <Button variant="outline" size="lg" className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white">Load More Articles</Button>
          </motion.div>
        )}
      </div>

      <section className="py-16 bg-gradient-to-r from-red-50 to-green-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Stay Updated</h2>
            <p className="text-lg text-gray-700 mb-8">Subscribe to our newsletter to receive the latest case updates, stories, and calls to action directly in your inbox.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input type="email" placeholder="Enter your email" className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent" />
              <Button className="bg-red-600 hover:bg-red-700 px-8">Subscribe</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default BlogPage;