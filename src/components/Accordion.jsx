import star from '../assets/images/icon-star.svg';
import Question from './Question.jsx';
import { useState } from 'react';

const Accordion = ({ data }) => {
  const [faqIndex, setFaqIndex] = useState(null);

  const handleAnswerToggle = (index) => {
    setFaqIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section className="font-sans bg-white rounded-lg w-[clamp(327px,90vw,600px)] pt-10 px-6 -mt-[18vh] sm:-mt[10vh]">
      <header className="flex items-center space-x-4">
        <img src={star} alt="" className="w-6 h-6 lg:w-10 lg:h-10" />
        <h1 className="text-heading sm:text-heading-md font-bold">FAQs</h1>
      </header>
      <dl className="space-y-0">
        {data.map((item, index) => (
          <Question
            key={index}
            item={item}
            index={index}
            isOpen={faqIndex === index}
            onToggle={() => handleAnswerToggle(index)}
          />
        ))}
      </dl>
    </section>
  );
};

export default Accordion;
