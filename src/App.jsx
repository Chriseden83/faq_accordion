import Accordion from './components/Accordion';
import { faqsData } from './constants/data.js';

const App = () => {
  return (
    <main className="relative min-h-screen flex items-center justify-center">
      <div className="absolute inset-0 -z-20 bg-purple-light" />
      <div
        className="absolute top-0 left-0 right-0 -z-10
                      h-70 sm:h-80
                      bg-[url('/src/assets/images/background-pattern-mobile.svg')]
                      sm:bg-[url('/src/assets/images/background-pattern-desktop.svg')]
                      bg-cover bg-top"
      />
      <Accordion data={faqsData} />
    </main>
  );
};

export default App;
