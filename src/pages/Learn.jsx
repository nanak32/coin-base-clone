import Header from '../components/layout/Header';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import ExploreCrypto from '../components/sections/ExploreCrypto';
import Trader from '../components/sections/Trader';
import Base from '../components/sections/Base';
import Learn from '../components/sections/Learn';
import Control from '../components/sections/Control';

const LearnPage = () => (
  <div className="min-h-screen flex flex-col">
    <Header />
    <main className="flex-1">
      <Hero />
      <ExploreCrypto />
      <Trader />
      <Base />
      <Learn />
      <Control />
    </main>
    <Footer />
  </div>
);

export default LearnPage;
