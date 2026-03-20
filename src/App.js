import { Home } from './Home.js';
import { Calendar } from './Calendar.js';
import { LiveStream } from './LiveStream.js';
import { COC, Pope, Saints } from './Faith.js';
import { Location } from './Location.js';
import { Routes, Route } from 'react-router-dom';
import { Navbar } from './designKit/Navbar.js';
import { Ministries } from './Ministries.js';
import { Gallery } from './Gallery.js';
import { Footer } from './Footer.js';
import { useEffect, useState } from 'react';

function Page({ children }) {
  return <div className="page">{children}</div>;
}

function App() {
  const [navHeight, setNavHeight] = useState(null);

  useEffect(() => {
    const nav = document.querySelector('.menuContainer');

    if (nav) {
      const navHeightVal = nav.getBoundingClientRect().height + "px"
      const articlePaddingTop = (parseInt(navHeightVal) + 50) + "px";
      setNavHeight(articlePaddingTop);
    }
  }, [])

  return (
    <div style = {{ position: "relative"}}>
      <div style={{ zIndex: 999, position: "fixed", overflow: ""}}>
        <Navbar />
      </div>

      <Routes>
        <Route path="/" element={<Page><Home /></Page>} />
        <Route path="/Ministries" element={<Page><Ministries height={navHeight} /></Page>} />
        <Route path="/Calendar" element={<Page><Calendar height={navHeight} /></Page>} />
        <Route path="/LiveStream" element={<Page><LiveStream height={navHeight} /></Page>} />
        <Route path="/COC" element={<Page><COC height={navHeight} /></Page>} />
        <Route path="/PT" element={<Page><Pope height={navHeight} /></Page>} />
        <Route path="/Saints" element={<Page><Saints height={navHeight} /></Page>} />
        <Route path="/Location" element={<Page><Location height={navHeight} /></Page>} />
        <Route path="/Gallery" element={<Page><Gallery height={navHeight} /></Page>} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
