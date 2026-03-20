import "./App.css";
import "./styleguide.css";
import "./Ministries.css";
import { Header, PrimaryButton } from './designKit/icons.js';
import { EventTab } from './fetchData.js';
import { useEffect } from 'react';
import beaconLogo from './img/beaconLogo.png';
import scouts from './img/scouts.png';
import deacons from './img/deaconClass.svg';
import twoMites from './img/twoMites.svg';
import Agape from './img/Agabhy.svg';

const ministries = [
    {
        serviceName: "The Beacon Theological Seminary",
        time: "6:00 PM To 7:15 PM",
        description: "",
        logo: beaconLogo,
    },
    {
        serviceName: "Deacons Class",
        time: "6:00 PM To 7:15 PM",
        description: "",
        logo: deacons,
    },
    {
        serviceName: "Kids Hymns Lessons",
        time: "6:00 PM To 7:15 PM",
        description: "",
        logo: null,
    },
    {
        serviceName: "Adult Hymns Lessons",
        time: "6:00 PM To 7:15 PM",
        description: "",
        logo: null,
    },
    {
        serviceName: "Girls Hymns Lessons",
        time: "6:00 PM To 7:15 PM",
        description: "",
        logo: null,
    },
    {
        serviceName: "Scouts",
        time: "6:00 PM To 7:15 PM",
        description: "",
        logo: scouts,
    },
    {
        serviceName: "Two Mites Community Service",
        time: "6:00 PM To 7:15 PM",
        description: "",
        logo: twoMites,
    },
    {
        serviceName: "Agape Service",
        time: "6:00 PM To 7:15 PM",
        description: "",
        logo: Agape,
    },
    {
        serviceName: "Youth Meeting",
        time: "6:00 PM To 7:15 PM",
        description: "",
        logo: null,
    },
    {
        serviceName: "KooGi Service",
        time: "6:00 PM To 7:15 PM",
        description: "",
        logo: null,
    },
    {
        serviceName: "Arabic Bible Studies",
        time: "6:00 PM To 7:15 PM",
        description: "",
        logo: null,
    },
];

export const Ministries = (props) => {
    useEffect(() => {
        const ministryCards = document.querySelectorAll('.ministriesList .ministryCard');

        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    entry.target.style.transitionDelay = `${index * 0.08}s`;
                    entry.target.classList.add('isVisible');
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.15,
            rootMargin: '0px 0px -40px 0px',
        });

        ministryCards.forEach((card) => observer.observe(card));

        return () => {
            ministryCards.forEach((card) => observer.unobserve(card));
            observer.disconnect();
        };
    }, []);

    return (
        <div className="article" style={{ paddingTop: props.height }} >
            <Header textColor="var(--sixthly)" title="Ministries" color="var(--sixthly)" />

            <div className="ministriesButtons" style={{ padding: 'var(--paddingSides)' }}>
                <PrimaryButton backgroundColor="var(--primary)" borderColor="var(--fifthly)" textColor="var(--thirdly)" content="Theology" />
                <PrimaryButton backgroundColor="var(--primary)" borderColor="var(--fifthly)" textColor="var(--thirdly)" content="Hymns and Praises" />
                <PrimaryButton backgroundColor="var(--primary)" borderColor="var(--fifthly)" textColor="var(--thirdly)" content="Fellowship" />
            </div>

            <div className="ministriesList" style={{ padding: 'var(--paddingSides)' }}>
                {ministries.map((ministry) => (
                    <article className="ministryCard" key={ministry.serviceName}>
                        <EventTab
                            color="var(--sixthly)"
                            title={ministry.serviceName}
                            time={ministry.time}
                            description={ministry.description}
                        />
                        {ministry.logo && (
                            <div className="ministryCardMedia">
                                <img
                                    className="ministryCardImage"
                                    src={ministry.logo}
                                    alt={ministry.serviceName}
                                />
                            </div>
                        )}
                    </article>
                ))}
            </div>
        </div>
    )
}

export default function init() {
    return (
        <Ministries height="" />
    )
}
