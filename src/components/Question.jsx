import minus from '../assets/images/icon-minus.svg';
import plus from '../assets/images/icon-plus.svg';

const Question = ({ item, isOpen, onToggle, index }) => {
  return (
    <>
      <dt>
        <button
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={`answer-${index}`}
          className={`w-full flex justify-between items-center py-4 text-left hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent ${isOpen ? 'border-b-none' : 'border-b border-purple-light'}`}
        >
          <span className="max-w-[clamp(225px,60vw,449px)] text-body font-semibold">
            {item.question}
          </span>
          <img
            src={isOpen ? minus : plus}
            alt={isOpen ? 'close faq answer' : 'show faq answer'}
            className="shrink-0"
          />
        </button>
      </dt>
      <dd
        id={`answer-${index}`}
        className={`overflow-hidden transition-all duration-200 text-sm sm:text-body leading-5.5 text-purple-main spacing-md border-b border-purple-light last:border-b-0 ${isOpen ? 'max-h-96 pb-6' : 'max-h-0'}`}
      >
        {item.answer}
      </dd>
    </>
  );
};

export default Question;
