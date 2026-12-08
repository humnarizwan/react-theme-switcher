import './App.css';
import {ThemeProvider, useTheme } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Content from './components/Content';
import Footer from './components/Footer';

function AppContent() {
  const { theme } = useTheme();
  return (
    <div className={theme}>
      <Navbar />
      <hr />
      <Content />
      <hr />
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
