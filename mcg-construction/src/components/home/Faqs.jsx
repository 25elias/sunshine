'use client';
import { useState } from 'react';

// Faq lists
const faqs = [
  {
    question: "What is Next.js?",
    answer: "Next.js is a React framework that enables server-side rendering and static site generation for high-performance web apps."
  },
  {
    question: "How do I use Tailwind CSS with Next.js?",
    answer: "You can initialize it via 'npx tailwindcss init' and configure your content paths in the config file."
  }
];


// Hide or Show button
export const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
};


  return (
    <div className="wrapper py-12">
      <Headline />
      <div className="space-y-4">
        {faqs.map((faq, index) => (
          <div key={index} className={`p-4 rounded-xl ${activeIndex === index ? 'bg-amber-400 text-white' : 'bg-white text-black/80 font-bold'}`}>
            <button
              className="w-full flex justify-between items-center gap-3 text-left focus:outline-none"
              onClick={() => toggleFAQ(index)}
            >
              <span className='text-sm  font-bold tracking-wide'>{faq.question}</span>
              <span className={`transform transition-transform duration-300 
             ${activeIndex === index ? 'rotate-180' : ''}`}> ▼
              </span>
            </button>
            {activeIndex === index && (
              <div className="mr-2 text-sm mt-2 text-white/90 font-semibold tracking-wider transition-all duration-300">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};


// Headline
export const Headline = () => {
  return (
    <div className="flex text-md justify-center mb-4">
      <p className="bg-amber-400 text-white/80 font-bold px-1">F</p>
      <span className="bg-white text-amber-400 font-bold">AQS</span>
    </div>
  );
};
