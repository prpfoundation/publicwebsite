import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import { Heart, CreditCard, Smartphone, Building, Check, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/use-toast';
const DonationPage = () => {
  const [selectedTier, setSelectedTier] = useState(null);
  const [customAmount, setCustomAmount] = useState('');
  const [donationType, setDonationType] = useState('one-time');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const donationTiers = [{
    id: 1,
    amount: 25,
    title: 'Case Filing Fee',
    description: 'Covers the initial court fees for one legal case.',
    impact: 'Initiates 1 case',
    popular: false
  }, {
    id: 2,
    amount: 50,
    title: 'Family Support',
    description: 'Provides essential supplies for a prisoner\'s family for a week.',
    impact: 'Supports 1 family',
    popular: true
  }, {
    id: 3,
    amount: 100,
    title: 'Legal Aid',
    description: 'Funds one hour of a lawyer\'s time for case preparation.',
    impact: '1 hour of legal help',
    popular: false
  }, {
    id: 4,
    amount: 250,
    title: 'Bail Fund',
    description: 'Contributes to the bail fund for one prisoner.',
    impact: 'Helps free 1 prisoner',
    popular: false
  }, {
    id: 5,
    amount: 500,
    title: 'Full Case Support',
    description: 'Helps cover the full legal costs for a minor case.',
    impact: 'Resolves 1 case',
    popular: false
  }, {
    id: 6,
    amount: 1000,
    title: 'Major Case Fund',
    description: 'Significant contribution to a major, complex legal battle.',
    impact: 'Major case support',
    popular: false
  }];
  const recentDonors = [{
    name: 'Anonymous',
    amount: 500,
    time: '2 minutes ago'
  }, {
    name: 'Ahmed K.',
    amount: 100,
    time: '15 minutes ago'
  }, {
    name: 'Fatima S.',
    amount: 250,
    time: '1 hour ago'
  }, {
    name: 'Anonymous',
    amount: 50,
    time: '2 hours ago'
  }, {
    name: 'Zoya R.',
    amount: 1000,
    time: '3 hours ago'
  }];
  const handleDonation = e => {
    e.preventDefault();
    toast({
      title: "🚧 Payment processing isn't implemented yet—but don't worry! You can request it in your next prompt! 🚀"
    });
  };
  const handleTierSelect = tier => {
    setSelectedTier(tier);
    setCustomAmount('');
  };
  const handleCustomAmountChange = e => {
    setCustomAmount(e.target.value);
    setSelectedTier(null);
  };
  return <>
      <Helmet>
        <title>Donate Now - PRP</title>
        <meta name="description" content="Support the fight for justice. Your donation to PRP provides crucial legal aid and family support for the prisoners of 9th May." />
      </Helmet>

      <section className="relative py-20 bg-gradient-to-r from-red-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{
          opacity: 0,
          y: 30
        }} animate={{
          opacity: 1,
          y: 0
        }} transition={{
          duration: 0.8
        }} className="text-center text-white">
            <h1 className="text-5xl md:text-6xl font-bold mb-6">Support the Fight for Justice</h1>
            <p className="text-xl md:text-2xl max-w-3xl mx-auto mb-8">Your donation provides legal aid, supports families, and gives hope to the unjustly imprisoned.</p>
            <div className="flex items-center justify-center space-x-8 text-lg">
              <div className="flex items-center"><Check className="w-6 h-6 mr-2" /><span>100% Secure</span></div>
              <div className="flex items-center"><Check className="w-6 h-6 mr-2" /><span>Tax Deductible</span></div>
              <div className="flex items-center"><Check className="w-6 h-6 mr-2" /><span>Direct Impact</span></div>
            </div>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <motion.div initial={{
            opacity: 0,
            y: 30
          }} animate={{
            opacity: 1,
            y: 0
          }} transition={{
            duration: 0.8
          }} className="bg-white rounded-xl shadow-lg p-8">
              <h2 className="text-3xl font-bold text-gray-900 mb-8">Choose Your Impact</h2>
              <div className="flex bg-gray-100 rounded-lg p-1 mb-8">
                <button onClick={() => setDonationType('one-time')} className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-colors ${donationType === 'one-time' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}>One-time Donation</button>
                <button onClick={() => setDonationType('monthly')} className={`flex-1 py-3 px-4 rounded-md text-sm font-medium transition-colors ${donationType === 'monthly' ? 'bg-white text-red-600 shadow-sm' : 'text-gray-600 hover:text-gray-900'}`}>Monthly Giving</button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                {donationTiers.map(tier => <div key={tier.id} onClick={() => handleTierSelect(tier)} className={`donation-tier relative p-6 rounded-lg cursor-pointer ${selectedTier?.id === tier.id ? 'selected' : 'bg-gray-50 hover:bg-gray-100'}`}>
                    {tier.popular && <div className="absolute -top-3 left-1/2 transform -translate-x-1/2"><span className="bg-red-600 text-white text-xs font-medium px-3 py-1 rounded-full flex items-center"><Star className="w-3 h-3 mr-1" />Most Popular</span></div>}
                    <div className="text-2xl font-bold text-red-600 mb-2">${tier.amount}</div>
                    <h3 className="font-semibold text-gray-900 mb-2">{tier.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{tier.description}</p>
                    <div className="text-xs text-red-600 font-medium">{tier.impact}</div>
                  </div>)}
              </div>
              <div className="mb-8">
                <label className="block text-sm font-medium text-gray-700 mb-2">Or enter a custom amount</label>
                <div className="relative">
                  <span className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-500">$</span>
                  <input type="number" value={customAmount} onChange={handleCustomAmountChange} placeholder="Enter amount" className="w-full pl-8 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent" min="1" />
                </div>
              </div>
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <button onClick={() => setPaymentMethod('card')} className={`p-4 border-2 rounded-lg flex items-center justify-center space-x-2 transition-colors ${paymentMethod === 'card' ? 'border-red-600 bg-red-50 text-red-600' : 'border-gray-200 hover:border-gray-300'}`}><CreditCard className="w-5 h-5" /><span>Credit/Debit Card</span></button>
                  <button onClick={() => setPaymentMethod('paypal')} className={`p-4 border-2 rounded-lg flex items-center justify-center space-x-2 transition-colors ${paymentMethod === 'paypal' ? 'border-red-600 bg-red-50 text-red-600' : 'border-gray-200 hover:border-gray-300'}`}><Smartphone className="w-5 h-5" /><span>PayPal</span></button>
                  <button onClick={() => setPaymentMethod('bank')} className={`p-4 border-2 rounded-lg flex items-center justify-center space-x-2 transition-colors ${paymentMethod === 'bank' ? 'border-red-600 bg-red-50 text-red-600' : 'border-gray-200 hover:border-gray-300'}`}><Building className="w-5 h-5" /><span>Bank Transfer</span></button>
                </div>
              </div>
              <div className="bg-red-50 rounded-lg p-6 mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Donation Summary</h3>
                <div className="flex justify-between items-center mb-2"><span className="text-gray-600">Amount:</span><span className="font-semibold">${selectedTier ? selectedTier.amount : customAmount || '0'}{donationType === 'monthly' && '/month'}</span></div>
                <div className="flex justify-between items-center mb-2"><span className="text-gray-600">Type:</span><span className="font-semibold capitalize">{donationType.replace('-', ' ')}</span></div>
                <div className="flex justify-between items-center"><span className="text-gray-600">Payment:</span><span className="font-semibold capitalize">{paymentMethod === 'card' ? 'Credit/Debit Card' : paymentMethod}</span></div>
              </div>
              <Button onClick={handleDonation} size="lg" className="w-full bg-red-600 hover:bg-red-700 text-lg py-4" disabled={!selectedTier && !customAmount}><Heart className="w-5 h-5 mr-2" />Donate Now</Button>
              <p className="text-sm text-gray-500 text-center mt-4">Your donation is secure and tax-deductible where applicable. You'll receive a receipt via email.</p>
            </motion.div>
          </div>
          <div className="space-y-8">
            <motion.div initial={{
            opacity: 0,
            x: 30
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8,
            delay: 0.2
          }} className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Your Impact</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between"><span className="text-gray-600">20000</span><span className="text-sm text-red-600">Filing fee for 1 case</span></div>
                <div className="flex items-center justify-between"><span className="text-gray-600">$50</span><span className="text-sm text-red-600">Week of family support</span></div>
                <div className="flex items-center justify-between"><span className="text-gray-600">$100</span><span className="text-sm text-red-600">1 hour of legal aid</span></div>
                <div className="flex items-center justify-between"><span className="text-gray-600">$250</span><span className="text-sm text-red-600">Contribute to bail fund</span></div>
              </div>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            x: 30
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8,
            delay: 0.4
          }} className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Recent Supporters</h3>
              <div className="space-y-4">
                {recentDonors.map((donor, index) => <div key={index} className="flex items-center justify-between"><div><div className="font-medium text-gray-900">{donor.name}</div><div className="text-sm text-gray-500">{donor.time}</div></div><div className="text-red-600 font-semibold">${donor.amount}</div></div>)}
              </div>
            </motion.div>
            <motion.div initial={{
            opacity: 0,
            x: 30
          }} animate={{
            opacity: 1,
            x: 0
          }} transition={{
            duration: 0.8,
            delay: 0.6
          }} className="bg-white rounded-xl shadow-lg p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-6">Why Donate?</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3"><Check className="w-5 h-5 text-red-600 mt-0.5" /><div><div className="font-medium text-gray-900">100% Transparency</div><div className="text-sm text-gray-600">Track exactly how your donation is used</div></div></div>
                <div className="flex items-start space-x-3"><Check className="w-5 h-5 text-red-600 mt-0.5" /><div><div className="font-medium text-gray-900">Direct Impact</div><div className="text-sm text-gray-600">95% of donations go directly to legal aid and family support</div></div></div>
                <div className="flex items-start space-x-3"><Check className="w-5 h-5 text-red-600 mt-0.5" /><div><div className="font-medium text-gray-900">Tax Deductible</div><div className="text-sm text-gray-600">Receive official tax receipt where applicable</div></div></div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </>;
};
export default DonationPage;