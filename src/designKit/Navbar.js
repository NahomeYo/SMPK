import logo from '../img/logo.png';
import "../styleguide.css";
import "../App.css";
import "./navBar.css";
import loadingImg from "../img/logo (1).png";
import outlineLogo from "../img/outline_logo.png";
import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { Facebook, Whatsapp, Youtube } from './icons.js';

export const Navbar = () => {
    const [dropdown, setDropdown] = useState(null);
    const [loading, setLoading] = useState({ fadeIn: false, fadeOut: false });
    const [resize, setResize] = useState(() => {
        if (typeof window !== "undefined") {
            if (window.innerWidth <= 1000) return 2;
        }
        return 1;
    });
    const [expandBurger, setExpandBurger] = useState(false);
    const [scroll, setScroll] = useState(false);

    const navigate = useNavigate();

    const handleResize = useCallback(() => {
        const width = window.innerWidth;
        if (width <= 1000) setResize(2);
        else setResize(1);
    }, []);

    useEffect(() => {
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, [handleResize]);

    useEffect(() => {
        const handleScroll = () => setScroll(false);
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    const activateLoad = (pageNum) => {
        setExpandBurger(false);
        setDropdown(null);
        setLoading({ fadeIn: true, fadeOut: false });
        setTimeout(() => {
            const routes = [
                "/",
                "/LiveStream",
                "/Location",
                "/COC",
                "/PT",
                "/Saints",
                "/Ministries",
                "/Calendar",
                "/Gallery",
            ];
            navigate(routes[pageNum] || "/");
            setLoading({ fadeIn: false, fadeOut: true });
        }, 2000);
    };

    useEffect(() => {
        if (expandBurger) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
    }, [expandBurger]);

    useEffect(() => {
        if (resize !== 2 && expandBurger) {
            setExpandBurger(false);
        }
    }, [resize, expandBurger]);

    const dropdownOptions = (index) => {
        const isActive = dropdown === index;
        const className = isActive ? "options" : "noOptions";

        const linkStyle = {
            background: "var(--primary)",
            color: expandBurger && resize === 2 ? "var(--thirdly)" : "",
        };

        switch (index) {
            case 1:
                return (
                    <div className={className}>
                        <button style={linkStyle} onClick={() => activateLoad(1)} className="dropdownLink">
                            <p>LiveStream</p>
                        </button>
                        <button style={linkStyle} onClick={() => activateLoad(2)} className="dropdownLink">
                            <p>Location</p>
                        </button>
                    </div>
                );
            case 2:
                return (
                    <div className={className}>
                        <button style={linkStyle} onClick={() => activateLoad(3)} className="dropdownLink">
                            <p>The Coptic Orthodox Church</p>
                        </button>
                        <button style={linkStyle} onClick={() => activateLoad(4)} className="dropdownLink">
                            <p>H.H Pope Tawadros II</p>
                        </button>
                        <button style={linkStyle} onClick={() => activateLoad(5)} className="dropdownLink">
                            <p>Our Saints</p>
                        </button>
                    </div>
                );
            default:
                return null;
        }
    };

    const isExpandedMobile = resize === 2 && expandBurger;

    const handleDropdownEnter = (index) => {
        if (isExpandedMobile) {
            return;
        }

        setDropdown(index);
    };

    const handleDropdownLeave = () => {
        if (isExpandedMobile) {
            return;
        }

        setDropdown(null);
    };

    const handleDropdownToggle = (index) => {
        if (!isExpandedMobile) {
            return;
        }

        setDropdown((prev) => (prev === index ? null : index));
    };

    return (
        <>
            <div className={`loadContainer ${loading.fadeOut ? "fadeOut" : ""} ${loading.fadeIn ? "fadeIn" : ""}`}>
                <div className="logoContainer">
                    <svg xmlns="http://www.w3.org/2000/svg">
                        <circle r="50%" cx="50%" cy="50%" fill="none" stroke="var(--fifthly)" strokeWidth="20" />
                    </svg>
                    <img src={loadingImg} alt="Loading" />
                </div>
            </div>

            <div
                className={`menuContainer ${resize === 2 ? (expandBurger ? "mobile expanded" : "mobile") : "fullScreen"}`}
                onClick={() => !expandBurger && resize === 2 && setExpandBurger(true)}
            >
                {resize === 2 && (
                    <button
                        className={`hamburgerMenu ${expandBurger ? "open" : ""}`}
                        onClick={(event) => {
                            event.stopPropagation();
                            setExpandBurger((prev) => !prev);
                        }}
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                )}

                <nav
                    className={`navContainer ${scroll ? "scroll" : ""} ${resize === 2 && !expandBurger ? "hiddenNav" : ""}`}
                    style={{
                        transform: (expandBurger && resize === 2) ? 'translateY(50%)' : '',
                        height: (expandBurger && resize === 2) ? '50vh' : 'auto',
                        overflow: "visible",
                    }}
                >
                    <span className="navGroup leftNav">
                        <li
                            className="link"
                            onMouseOver={() => handleDropdownEnter(1)}
                            onMouseLeave={handleDropdownLeave}
                            onClick={() => handleDropdownToggle(1)}
                        >
                            <p>Parish</p>
                            {dropdownOptions(1)}
                        </li>
                        <li
                            className="link"
                            onMouseOver={() => handleDropdownEnter(2)}
                            onMouseLeave={handleDropdownLeave}
                            onClick={() => handleDropdownToggle(2)}
                        >
                            <p>Faith</p>
                            {dropdownOptions(2)}
                        </li>
                        <li onClick={() => activateLoad(6)} className="link">
                            <p>Ministries</p>
                        </li>
                        <li onClick={() => activateLoad(7)} className="link">
                            <p>Calendar</p>
                        </li>
                        {expandBurger && resize === 2 && (
                            <li onClick={() => activateLoad(8)} className="link">
                                <p>Gallery</p>
                            </li>
                        )}
                    </span>

                    {(resize === 1 || (resize === 2 && !expandBurger)) && (
                        <span className="navGroup centerLogo">
                            <img onClick={() => activateLoad(0)} className="smpkLogo" src={logo} alt="logo" style={{ overflow: "visible" }} />
                        </span>
                    )}

                    <span className="navGroup rightNav" style={{ overflow: "visible" }}>
                        {resize === 1 && (
                            <li onClick={() => activateLoad(8)} className="link">
                                <p>Gallery</p>
                            </li>
                        )}

                        <li className={`socialLinks ${expandBurger && resize === 2 ? "linksExpand" : ""}`} style={{ zIndex: 1 }}>
                            <a href="https://www.facebook.com/SMPKChurchSeattle/" target="_blank" rel="noopener noreferrer">
                                <Facebook fill="var(--thirdly)" />
                            </a>
                            <a href="https://chat.whatsapp.com/I24sKttVnz1Dm3bsm6cnfe" target="_blank" rel="noopener noreferrer">
                                <Whatsapp fill="var(--thirdly)" />
                            </a>
                            <a href="https://www.youtube.com/@st.minapopekyrillosvicocbo8845" target="_blank" rel="noopener noreferrer">
                                <Youtube fill="var(--thirdly)" />
                            </a>
                        </li>

                        {(resize === 2 && expandBurger) && (
                            <img
                                onClick={() => activateLoad(0)}
                                className="smpkLogo"
                                src={outlineLogo}
                                alt="logo"
                                style={{
                                    display: "flex",
                                    justifyContent: "center",
                                    alignItems: "center",
                                    width: "100%",
                                    height: "100%",
                                    overflow: "visible",
                                    objectFit: "contain",
                                    position: "absolute",
                                    inset: 0,
                                    zIndex: "0",
                                    mixBlendMode: "overlay",
                                    opacity: "0.25",
                                }}
                            />
                        )}
                    </span>
                </nav>
            </div>
        </>
    );
};

export default Navbar;
