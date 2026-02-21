import './App.css';
import Header from './components/Header'
import DifferencesSection from './components/DifferencesSection';
import TeachingSection from './components/TeachingSection';
import IntroSection from './components/IntroSection';


export default function App() {

  return (
    <div className="App">
    <Header/>
      <main>
        <IntroSection/>
          <TeachingSection/>
          <DifferencesSection/>
      </main>
    </div>
  );
}


