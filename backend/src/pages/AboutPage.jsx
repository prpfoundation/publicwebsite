import React from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Users, Target, Gavel, Shield, Play } from 'lucide-react';

const AboutPage = () => {
  const milestones = [
    { year: 'May 2023', title: 'The Incident', description: 'Following the unjust arrests on 9th May, a group of lawyers and activists formed PRP to provide immediate legal aid.' },
    { year: 'June 2023', title: 'First Cases Taken', description: 'PRP officially took on its first 50 cases, representing peaceful protestors and activists.' },
    { year: 'Dec 2023', title: 'First Acquittal', description: 'Secured the first full acquittal for a young student who was wrongfully imprisoned.' },
    { year: 'Mar 2024', title: 'Family Support Program', description: 'Launched a program to provide financial and emotional support to the families of prisoners.' },
    { year: 'July 2024', title: 'International Awareness', description: 'Began a campaign to bring international attention to the human rights violations.' }
  ];

  const founders = [
    { name: 'Ahmed Ali Khan', role: 'Lead Counsel & Co-Founder', bio: 'A human rights lawyer with decades of experience fighting for the unjustly accused in Pakistan.', image: 'Portrait of a senior Pakistani lawyer, looking determined' },
    { name: 'Fatima Iqbal', role: 'Director of Operations & Co-Founder', bio: 'A community organizer and activist dedicated to supporting families affected by political injustice.', image: 'Portrait of a confident Pakistani woman in professional attire' },
    { name: 'Dr. Zoya Rehman', role: 'Advocacy Director', bio: 'A political scientist and researcher focused on exposing human rights abuses and advocating for reform.', image: 'An academic Pakistani woman in her office' }
  ];

  return (
    <>
      <Helmet>
        <title>About Us - PRP</title>
        <meta name="description" content="Learn about PRP's mission, our team, and our unwavering commitment to securing justice for the political prisoners of 9th May in Pakistan." />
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
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Our Fight for Justice</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto">
              PRP was born from a need to defend the innocent and uphold the rule of law in Pakistan.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Our Mission</h2>
              <p className="text-lg text-gray-700 mb-6">
                The Prisoner Relief Pakistan (PRP) initiative is dedicated to providing comprehensive legal, financial, and humanitarian aid to the individuals unjustly imprisoned following the 9th May false flag operation in Pakistan.
              </p>
              <p className="text-lg text-gray-700 mb-8">
                We fight tirelessly to secure their freedom, support their families, and expose the truth behind these politically motivated arrests. Our mission is to ensure that justice prevails and that no voice is silenced.
              </p>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center">
                  <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Gavel className="w-8 h-8 text-red-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Legal Defense</h3>
                  <p className="text-sm text-gray-600">Free, robust legal representation for all prisoners.</p>
                </div>
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <Users className="w-8 h-8 text-blue-600" />
                  </div>
                  <h3 className="font-semibold text-gray-900">Family Support</h3>
                  <p className="text-sm text-gray-600">Financial and emotional aid for affected families.</p>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img 
                className="w-full h-96 object-cover rounded-xl shadow-lg"
                alt="A peaceful protest in Pakistan demanding justice"
               src="https://images.unsplash.com/photo-1699561252839-f1d023d9de09" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Founders Section */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Passionate leaders dedicated to fighting for the rights of the oppressed.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {founders.map((founder, index) => (
              <motion.div
                key={founder.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-white rounded-xl p-8 shadow-lg text-center card-hover"
              >
                <img 
                  className="w-32 h-32 rounded-full mx-auto mb-6 object-cover"
                  alt={`${founder.name}, ${founder.role}`}
                 src="https://images.unsplash.com/photo-1652841190565-b96e0acbae17" />
                <h3 className="text-xl font-bold text-gray-900 mb-2">{founder.name}</h3>
                <p className="text-red-600 font-medium mb-4">{founder.role}</p>
                <p className="text-gray-600">{founder.bio}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Journey</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              A timeline of our fight for justice since May 9th, 2023.
            </p>
          </motion.div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-red-200"></div>
            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className={`flex items-center ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
                >
                  <div className={`w-1/2 ${index % 2 === 0 ? 'pr-8 text-right' : 'pl-8 text-left'}`}>
                    <div className="bg-white p-6 rounded-xl shadow-lg">
                      <div className="text-2xl font-bold text-red-600 mb-2">{milestone.year}</div>
                      <h3 className="text-xl font-semibold text-gray-900 mb-3">{milestone.title}</h3>
                      <p className="text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="relative z-10">
                    <div className="w-4 h-4 bg-red-600 rounded-full border-4 border-white shadow-lg"></div>
                  </div>
                  <div className="w-1/2"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Impact Video */}
      <section className="py-16 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-white mb-4">See Our Fight in Action</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Watch how we are challenging injustice and supporting the brave people of Pakistan.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative max-w-4xl mx-auto"
          >
            <div className="relative rounded-xl overflow-hidden shadow-2xl group cursor-pointer">
              <img 
                className="w-full h-96 object-cover group-hover:scale-105 transition-transform duration-300"
                alt="Video thumbnail showing a montage of protest footage and courtroom scenes"
               src="https://images.unsplash.com/photo-1701006281278-077717b510cc" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                <div className="w-20 h-20 bg-white/90 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play className="w-10 h-10 text-gray-900 ml-1" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-semibold mb-2">PRP: The Fight for Freedom</h3>
                <p className="text-gray-200">Our story, our mission, our promise to the people.</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-16 bg-gradient-to-r from-red-50 to-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Core Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide our every action in the pursuit of justice.
            </p>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: Gavel, title: 'Justice', description: 'Unyielding pursuit of legal justice for every individual.' },
              { icon: Target, title: 'Integrity', description: 'Operating with complete honesty and transparency.' },
              { icon: Shield, title: 'Courage', description: 'Standing firm against oppression and injustice.' },
              { icon: Users, title: 'Compassion', description: 'Supporting prisoners and their families with empathy.' }
            ].map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <value.icon className="w-8 h-8 text-red-600" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default AboutPage;