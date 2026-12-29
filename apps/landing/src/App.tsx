import { useState } from 'react';
import { About } from './components/About';
import { End } from './components/End';
import { Family } from './components/Family';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Nav } from './components/Nav';
import { PhraseTest } from './components/PhraseTest';
import { Start } from './components/Start';
import { Today } from './components/Today';
import { Trades } from './components/Trades';
import type { Trade } from './lib/trades';

/** Scrolls to a section without adding a step to the browser history. */
const goTo = (id: string) => document.getElementById(id)?.scrollIntoView();

/**
 * The Nakiros landing page, written as a conversation. Iris asks what the
 * visitor does; the answer repaints the example below in that trade's colours.
 */
export default function App() {
  const [trade, setTrade] = useState<Trade>('pottery');
  return (
    <>
      <Nav />
      <main id="main">
        <Hero
          onTrade={(id) => {
            setTrade(id);
            goTo('iris');
          }}
          onOther={() => {
            goTo('test');
            document.getElementById('sentence')?.focus({ preventScroll: true });
          }}
        />
        <Trades trade={trade} onTrade={setTrade} />
        <PhraseTest />
        <Today />
        <About />
        <Family />
        <Start />
        <Faq />
        <End />
      </main>
      <Footer />
    </>
  );
}
