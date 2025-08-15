import React, { useState, useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Gavel, Users, Shield, Calendar, Play, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

const HeroSection = ({ slides }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="relative h-screen overflow-hidden">
      <div className="slideshow-container h-full">
        {slides.map((slide, index) => (
          <div key={index} className={`slide ${index === currentSlide ? 'active' : ''}`}>
            <div className="relative h-full">
              <img  className="w-full h-full object-cover" alt={slide.title} src="https://images.unsplash.com/photo-1484201927383-f03f6583b837" />
              <div className="absolute inset-0 bg-black/40" />
            </div>
          </div>
        ))}
      </div>

      <div className="absolute inset-0 flex items-center justify-center">
        <div className="text-center text-white max-w-4xl mx-auto px-4">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl font-bold mb-6"
          >
            {slides[currentSlide].title}
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl mb-8 text-gray-200"
          >
            {slides[currentSlide].subtitle}
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link to="/donate">
              <Button size="lg" className="bg-red-600 hover:bg-red-700 text-lg px-8 py-4">
                Donate Now
                <Heart className="ml-2 w-5 h-5" />
              </Button>
            </Link>
            <Link to="/shop">
              <Button size="lg" variant="outline" className="text-black border-white hover:bg-[#ccc] hover:text-gray-900 text-lg px-8 py-4 transition-all duration-300">
                Shop Now
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-2">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`w-3 h-3 rounded-full transition-colors ${
              index === currentSlide ? 'bg-white' : 'bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

const ImpactStats = () => (
  <section className="py-16 bg-gradient-to-r from-red-50 to-green-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Gavel className="w-8 h-8 text-white" />
          </div>
          <div className="text-4xl font-bold text-gray-900 mb-2">500+</div>
          <div className="text-gray-600">Cases Supported</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }} className="text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Users className="w-8 h-8 text-white" />
          </div>
          <div className="text-4xl font-bold text-gray-900 mb-2">2,000+</div>
          <div className="text-gray-600">Families Assisted</div>
        </motion.div>
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.4 }} className="text-center">
          <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-white" />
          </div>
          <div className="text-4xl font-bold text-gray-900 mb-2">150+</div>
          <div className="text-gray-600">Legal Cases Active</div>
        </motion.div>
      </div>
    </div>
  </section>
);

const BlogSection = ({ posts }) => (
  <section className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Latest Updates</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Stay informed about our fight for justice and the impact of your support.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post, index) => (
          <motion.article key={post.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }} className="bg-white rounded-xl shadow-lg overflow-hidden card-hover">
            <img  className="w-full h-48 object-cover" alt={post.title} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
            <div className="p-6">
              <div className="flex items-center mb-3">
                <span className="bg-red-100 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded">{post.category}</span>
                <span className="text-gray-500 text-sm ml-auto flex items-center"><Calendar className="w-4 h-4 mr-1" />{new Date(post.date).toLocaleDateString()}</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">{post.title}</h3>
              <p className="text-gray-600 mb-4">{post.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">By {post.author}</span>
                <Link to="/blog" className="text-red-600 hover:text-red-700 font-medium text-sm flex items-center">Read More <ArrowRight className="w-4 h-4 ml-1" /></Link>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
      <div className="text-center mt-12">
        <Link to="/blog">
          <Button size="lg" variant="outline" className="border-red-600 text-red-600 hover:bg-red-600 hover:text-white">View All Posts<ArrowRight className="ml-2 w-5 h-5" /></Button>
        </Link>
      </div>
    </div>
  </section>
);

const TestimonialsSection = ({ testimonials }) => (
  <section className="py-16 bg-gray-50">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">Voices of Hope</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Real stories from the families we are fighting for.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((testimonial, index) => (
          <motion.div key={testimonial.id} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: index * 0.1 }} className="bg-white rounded-xl p-8 shadow-lg card-hover">
            <img  className="w-20 h-20 rounded-full mx-auto mb-6 object-cover" alt={`${testimonial.name}`} src="https://images.unsplash.com/photo-1595872018818-97555653a011" />
            <blockquote className="text-gray-700 text-center mb-6 italic">"{testimonial.quote}"</blockquote>
            <div className="text-center">
              <div className="font-semibold text-gray-900">{testimonial.name}</div>
              <div className="text-gray-500 text-sm">{testimonial.relation}</div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

const VideoSection = () => (
  <section className="py-16 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-bold text-gray-900 mb-4">See Our Fight</h2>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto">Watch how your support fuels the fight for justice and freedom.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="relative rounded-xl overflow-hidden shadow-lg group cursor-pointer">
          <img  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" alt="Video thumbnail about legal aid" src="https://images.unsplash.com/photo-1642190742336-efd9e521e0fb" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"><Play className="w-8 h-8 text-gray-900 ml-1" /></div>
          </div>
          <div className="absolute bottom-4 left-4 text-white">
            <h3 className="text-lg font-semibold">The Fight for Justice</h3>
            <p className="text-sm text-gray-200">4:15 minutes</p>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 0.6 }} className="relative rounded-xl overflow-hidden shadow-lg group cursor-pointer">
          <img  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300" alt="Video thumbnail of prisoner families" src="https://images.unsplash.com/photo-1575489847673-c55fea485238" />
          <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
            <div className="w-16 h-16 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform"><Play className="w-8 h-8 text-gray-900 ml-1" /></div>
          </div>
          <div className="absolute bottom-4 left-4 text-white">
            <h3 className="text-lg font-semibold">Waiting for Hope</h3>
            <p className="text-sm text-gray-200">3:50 minutes</p>
          </div>
        </motion.div>
      </div>
      <div className="text-center mt-12">
        <Link to="/media">
          <Button size="lg" variant="outline" className="border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">View All Videos<ArrowRight className="ml-2 w-5 h-5" /></Button>
        </Link>
      </div>
    </div>
  </section>
);

const CallToAction = () => (
  <section className="py-16 hero-gradient">
    <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">Ready to Join the Fight?</h2>
        <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">Your support can provide legal aid, support families, and bring an innocent person one step closer to freedom.</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/donate"><Button size="lg" className="bg-white text-red-600 hover:bg-gray-100 text-lg px-8 py-4">Start Donating<Heart className="ml-2 w-5 h-5" /></Button></Link>
          <Link to="/about"><Button size="lg" variant="outline" className="border-white text-black hover:bg-gray hover:text-red-600 text-lg px-8 py-4">Learn More<ArrowRight className="ml-2 w-5 h-5" /></Button></Link>
        </div>
      </motion.div>
    </div>
  </section>
);


const HomePage = () => {

  const heroSlides = [
    { type: 'image', src: 'A crowd of peaceful protestors in Pakistan with flags', title: 'Justice for the Innocent', subtitle: 'Fighting for the rights of those unjustly imprisoned after May 9th.' },
    { type: 'image', src: 'A family reunited, embracing with joy and relief', title: 'Reuniting Families', subtitle: 'Providing legal and financial aid to bring loved ones home.' },
    { type: 'image', src: 'A single person speaking at a podium to a large audience', title: 'Their Voices Must Be Heard', subtitle: 'Shining a light on the stories of political prisoners in Pakistan.' }
  ];

  const blogPosts = [
    { id: 1, title: 'Landmark Bail Granted for 12 Prisoners', excerpt: 'A major victory in court today as our legal team secured bail for 12 individuals unjustly detained.', date: '2024-07-20', author: 'Legal Team', category: 'Legal Victories', image: 'A courthouse with a gavel in the foreground' },
    { id: 2, title: 'A Look Inside: The Families Left Behind', excerpt: 'We share the heart-wrenching stories of the families separated from their loved ones.', date: '2024-07-18', author: 'A. Khan', category: 'Family Stories', image: 'A black and white photo of a family portrait' },
    { id: 3, title: 'Call to Action: Urgent Support Needed', excerpt: 'Our funds are running low as we take on more cases. Learn how you can help us continue the fight.', date: '2024-07-15', author: 'PRP Staff', category: 'Fundraising', image: 'A donation box with hands putting money in it' }
  ];

  const testimonials = [
    { id: 1, name: 'Fatima Ahmed', relation: 'Mother of a prisoner', quote: 'PRP gave us hope when we had none. Their lawyers are fighting for my son like he is their own. We are so grateful.', image: 'Portrait of a resilient Pakistani woman' },
    { id: 2, name: 'Ali Raza', relation: 'Brother of a prisoner', quote: 'Without the financial support from PRP, my family would have been lost. They helped us with daily needs while we fight this battle.', image: 'Portrait of a determined young man from Pakistan' },
    { id: 3, name: 'Sana Iqbal', relation: 'Wife of a prisoner', quote: 'Knowing that we are not alone has given us strength. PRP has built a community of support for all of us.', image: 'Portrait of a hopeful woman in traditional Pakistani clothing' }
  ];

  return (
    <>
      <Helmet>
        <title>PRP - Justice for 9th May Prisoners</title>
        <meta name="description" content="Join PRP in the fight for justice for the political prisoners of the 9th May false flag operation in Pakistan. Your support provides crucial legal and humanitarian aid." />
      </Helmet>
      <HeroSection slides={heroSlides} />
      <ImpactStats />
      <BlogSection posts={blogPosts} />
      <TestimonialsSection testimonials={testimonials} />
      <VideoSection />
      <CallToAction />
    </>
  );
};

export default HomePage;