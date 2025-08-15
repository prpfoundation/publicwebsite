import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Play, Image, Calendar, Filter, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';

const MediaFilter = ({ activeTab, searchTerm, setSearchTerm, selectedFilter, setSelectedFilter, filters }) => (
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
          placeholder={`Search ${activeTab}...`}
          className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
        />
      </div>
      <div className="flex items-center space-x-2">
        <Filter className="w-5 h-5 text-gray-400" />
        <div className="flex flex-wrap gap-2">
          {filters.map(filter => (
            <button
              key={filter.id}
              onClick={() => setSelectedFilter(filter.id)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                selectedFilter === filter.id
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {filter.name}
            </button>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

const PhotoGrid = ({ photos }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
    {photos.map((photo, index) => (
      <motion.div
        key={photo.id}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="bg-white rounded-xl shadow-lg overflow-hidden card-hover group cursor-pointer"
      >
        <div className="relative overflow-hidden">
          <img  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" alt={photo.title} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300" />
        </div>
        <div className="p-6">
          <div className="flex items-center mb-3">
            <span className={`text-xs font-medium px-2.5 py-0.5 rounded capitalize bg-red-100 text-red-800`}>{photo.category}</span>
            <span className="text-gray-500 text-xs ml-auto flex items-center"><Calendar className="w-3 h-3 mr-1" />{new Date(photo.date).toLocaleDateString()}</span>
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">{photo.title}</h3>
          <p className="text-gray-600 text-sm">{photo.description}</p>
        </div>
      </motion.div>
    ))}
  </div>
);

const VideoGrid = ({ videos }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
    {videos.map((video, index) => (
      <motion.div
        key={video.id}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: index * 0.1 }}
        className="bg-white rounded-xl shadow-lg overflow-hidden card-hover group cursor-pointer"
      >
        <div className="relative">
          <img  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" alt={video.title} src="https://images.unsplash.com/photo-1567443024551-f3e3cc2be870" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"><Play className="w-8 h-8 text-gray-900 ml-1" /></div>
          </div>
          <div className="absolute bottom-4 right-4 bg-black/70 text-white px-2 py-1 rounded text-sm">{video.duration}</div>
        </div>
        <div className="p-6">
          <div className="flex items-center mb-3">
            <span className={`text-xs font-medium px-2.5 py-0.5 rounded capitalize bg-blue-100 text-blue-800`}>{video.category}</span>
            <span className="text-gray-500 text-xs ml-auto flex items-center"><Calendar className="w-3 h-3 mr-1" />{new Date(video.date).toLocaleDateString()}</span>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 mb-3">{video.title}</h3>
          <p className="text-gray-600">{video.description}</p>
        </div>
      </motion.div>
    ))}
  </div>
);

const MediaPage = () => {
  const [activeTab, setActiveTab] = useState('photos');
  const [selectedFilter, setSelectedFilter] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const filters = [ { id: 'all', name: 'All' }, { id: '2024', name: '2024' }, { id: '2023', name: '2023' }, { id: 'protests', name: 'Protests' }, { id: 'court', name: 'Court' }, { id: 'families', name: 'Families' }];
  const photos = [
    { id: 1, title: 'Peaceful Protest in Islamabad', description: 'Thousands gather to demand justice for political prisoners.', image: 'Large crowd of peaceful protesters in Islamabad', category: 'protests', year: '2024', date: '2024-07-15' },
    { id: 2, title: 'Family members outside court', description: 'Families anxiously wait for news of their loved ones.', image: 'A group of concerned family members outside a courthouse', category: 'families', year: '2024', date: '2024-07-10' },
    { id: 3, title: 'Legal Team Strategy Session', description: 'Our lawyers preparing for a major court hearing.', image: 'Lawyers gathered around a table with books and documents', category: 'court', year: '2024', date: '2024-07-05' },
    { id: 4, title: 'Vigil for the Detained', description: 'A candlelight vigil held in Lahore.', image: 'People holding candles at a nighttime vigil', category: 'protests', year: '2023', date: '2023-12-20' },
    { id: 5, title: 'A Joyful Reunion', description: 'A released prisoner embracing his family.', image: 'A man joyfully embracing his family after being released', category: 'families', year: '2023', date: '2023-12-15' },
    { id: 6, title: 'Press Conference', description: 'Announcing a new legal challenge.', image: 'A person speaking at a podium during a press conference', category: 'court', year: '2023', date: '2023-12-10' }
  ];
  const videos = [
    { id: 1, title: 'The Fight For Justice: A PRP Documentary', description: 'Our work, our mission, and the people we fight for.', thumbnail: 'Montage of courtroom scenes and protest footage', duration: '8:15', category: 'documentary', year: '2024', date: '2024-07-15' },
    { id: 2, title: 'Voices of the Voiceless', description: 'Families of the 9th May prisoners share their stories.', thumbnail: 'Close-up shot of a family member speaking emotionally', duration: '5:30', category: 'interviews', year: '2024', date: '2024-07-10' },
    { id: 3, title: 'Inside the Courtroom Battle', description: 'Our lead counsel explains the legal strategy.', thumbnail: 'A lawyer explaining legal documents in an office', duration: '4:20', category: 'legal', year: '2024', date: '2024-07-05' },
    { id: 4, title: 'A Year of Struggle: Retrospective', description: 'Looking back at the key moments of the past year.', thumbnail: 'A collage of images and video clips from the past year', duration: '6:00', category: 'retrospective', year: '2023', date: '2023-12-31' }
  ];

  const currentMedia = activeTab === 'photos' ? photos : videos;
  const filteredMedia = currentMedia.filter(item => {
    const matchesFilter = selectedFilter === 'all' || item.category === selectedFilter || item.year === selectedFilter;
    const matchesSearch = item.title.toLowerCase().includes(searchTerm.toLowerCase()) || item.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <>
      <Helmet>
        <title>Media Gallery - PRP</title>
        <meta name="description" content="Explore photos and videos documenting the fight for justice for the 9th May prisoners in Pakistan. Witness the protests, the courtroom battles, and the stories of the families." />
      </Helmet>
      <section className="relative py-20 bg-gradient-to-r from-red-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Media Gallery</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">Documenting the struggle for justice and the resilience of the human spirit.</p>
          </motion.div>
        </div>
      </section>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex justify-center mb-8">
          <div className="bg-gray-100 rounded-lg p-1">
            <button onClick={() => setActiveTab('photos')} className={`flex items-center px-6 py-3 rounded-md text-sm font-medium transition-colors ${activeTab === 'photos' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}><Image className="w-4 h-4 mr-2" />Photos ({photos.length})</button>
            <button onClick={() => setActiveTab('videos')} className={`flex items-center px-6 py-3 rounded-md text-sm font-medium transition-colors ${activeTab === 'videos' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}><Play className="w-4 h-4 mr-2" />Videos ({videos.length})</button>
          </div>
        </div>
        <MediaFilter activeTab={activeTab} searchTerm={searchTerm} setSearchTerm={setSearchTerm} selectedFilter={selectedFilter} setSelectedFilter={setSelectedFilter} filters={filters} />
        {activeTab === 'photos' ? <PhotoGrid photos={filteredMedia} /> : <VideoGrid videos={filteredMedia} />}
        {filteredMedia.length === 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-12">
            <div className="text-gray-400 mb-4">{activeTab === 'photos' ? <Image className="w-16 h-16 mx-auto" /> : <Play className="w-16 h-16 mx-auto" />}</div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No {activeTab} found</h3>
            <p className="text-gray-600">Try adjusting your search or filter criteria.</p>
          </motion.div>
        )}
        {filteredMedia.length > 0 && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mt-12">
            <Button variant="outline" size="lg" className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white">Load More {activeTab === 'photos' ? 'Photos' : 'Videos'}</Button>
          </motion.div>
        )}
      </div>
      <section className="py-16 bg-gradient-to-r from-red-50 to-green-50">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Be Part of the Story</h2>
            <p className="text-lg text-gray-700 mb-8">Every photo and video tells a part of this important struggle. Join us in writing the next chapter—one of justice and freedom.</p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-red-600 hover:bg-red-700">Donate Now</Button>
              <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">Volunteer With Us</Button>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
};

export default MediaPage;