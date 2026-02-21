import './App.css';
import Header from './components/Header'
import DifferencesSection from './components/DifferencesSection';
import TeachingSection from './components/TeachingSection';


export default function App() {

  return (
    <div className="App">
    <Header/>
      <main>
          <TeachingSection/>
          <DifferencesSection/>
      </main>
 
    </div>
  );
}


