import './App.css';
import './styleguide.css';
import './Calendar.css';
import "./Faith.css";
import { useState, useEffect } from 'react';

const CHMEETINGS_CHURCH_ID = '4895C97227BEBCDF';
const formatDateParam = (value) => value.toISOString().slice(0, 10);

const buildEventsUrl = (year, month) => {
    const rangeStart = new Date(year, month - 1, 23);
    const rangeEnd = new Date(year, month + 2, 5);

    return `/api/chmeetings/Public/Calendar/Events?isPublicPage=true&chId=${CHMEETINGS_CHURCH_ID}&calendars=&start=${formatDateParam(rangeStart)}&end=${formatDateParam(rangeEnd)}`;
};

function extractCollection(payload) {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.Data)) return payload.Data;
    if (Array.isArray(payload?.events)) return payload.events;
    if (Array.isArray(payload?.data)) return payload.data;
    if (Array.isArray(payload?.result)) return payload.result;
    return [];
}

function normalizeEntry(item) {
    const title = item.Title || item.title || item.name || item.eventName || item.subject || item.calendarName;
    const startValue = item.Start || item.start || item.startDate || item.start_date || item.fromDate || item.date;
    const endValue = item.End || item.end || item.endDate || item.end_date || item.toDate || item.date;
    const recurrence = item.RecurrenceRule || item.reference_rule || item.recurrenceRule || item.recurrence || '';

    if (!title || !startValue) {
        return null;
    }

    const start = new Date(startValue);
    const end = endValue ? new Date(endValue) : new Date(startValue);

    if (Number.isNaN(start.getTime())) {
        return null;
    }

    return {
        title,
        description: item.Description || item.description || item.details || '',
        start,
        end: Number.isNaN(end.getTime()) ? start : end,
        recurrence,
    };
}

export function Calendar(props) {
    const [event, setEvent] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [isCompactCalendar, setIsCompactCalendar] = useState(() => (
        typeof window !== 'undefined' ? window.matchMedia('(max-width: 90rem)').matches : false
    ));

    const makeAPICall = async () => {
        try {
            setLoading(true);
            setError('');

            const response = await fetch(buildEventsUrl(currentYear, month), {
                headers: {
                    Accept: 'application/json',
                },
            });

            if (!response.ok) {
                throw new Error(`Calendar request failed with status ${response.status}`);
            }

            const data = await response.json();
            const items = extractCollection(data);
            const mappedEvents = items.map(normalizeEntry).filter(Boolean);

            if (items.length > 0 && mappedEvents.length === 0) {
                throw new Error('The CHMeetings events endpoint returned data, but the event date fields did not match the current mapper.');
            }

            const currentMonthEvents = mappedEvents.filter((e) => (
                e.start.getMonth() === month &&
                e.start.getFullYear() === currentYear
            ));

            setEvent(currentMonthEvents);
        } catch (error) {
            console.log(error);
            setEvent([]);
            setError(error.message || 'Unable to load calendar data.');
        } finally {
            setLoading(false);
        }
    }

    let dateObj = new Date();
    let month = dateObj.getMonth();
    let weekday = dateObj.getDate();
    let currentYear = dateObj.getFullYear();
    let firstDayofMonth = new Date(currentYear, month, 1).getDay();
    let lastDayOfMonth = new Date(currentYear, month + 1, 0).getDay();
    let year = <h1>{currentYear}</h1>
    let copticYearNum = currentYear - 284;
    let copticYear = <h1>{copticYearNum}</h1>
    let monthStr;
    let copticMonth;

    const getDaysInMonth = (month, year) => {
        return new Date(year, month + 1, 0).getDate();
    };

    const daysInCurrentMonth = getDaysInMonth(month, currentYear);
    const days = [];

    for (let i = 1; i <= daysInCurrentMonth; i++) {
        days.push(i);
    }

    for (let i = 1; i <= firstDayofMonth; i++) {
        days.unshift("");
    }

    for (let i = lastDayOfMonth; i < 6; i++) {
        days.push("");
    }

    switch (month) {
        case 0:
            monthStr = "January";
            copticMonth = weekday < 9 ? 'Koiak' : 'Tobi';
            break;
        case 1:
            monthStr = "February";
            copticMonth = weekday < 8 ? 'Tobi' : 'Meshir';
            break;
        case 2:
            monthStr = "March";
            copticMonth = weekday < 10 ? 'Meshir' : 'Paremhat';
            break;
        case 3:
            monthStr = "April";
            copticMonth = weekday < 9 ? 'Paremhat' : 'Paremoude';
            break;
        case 4:
            monthStr = "May";
            copticMonth = weekday < 9 ? 'Paremoude' : 'Pashons';
            break;
        case 5:
            monthStr = "June";
            copticMonth = weekday < 8 ? 'Pashons' : 'Paoni';
            break;
        case 6:
            monthStr = "July";
            copticMonth = weekday < 8 ? 'Paoni' : 'Epip';
            break;
        case 7:
            monthStr = "August";
            copticMonth = weekday < 7 ? 'Epip' : 'Mesori';
            break;
        case 8:
            monthStr = "September";
            copticMonth = weekday < 11 ? 'Mesori' : 'Thout';
            break;
        case 9:
            monthStr = "October";
            copticMonth = weekday < 11 ? 'Thout' : 'Paopi';
            break;
        case 10:
            monthStr = "November";
            copticMonth = weekday < 10 ? 'Paopi' : 'Hathor';
            break;
        case 11:
            monthStr = "December";
            copticMonth = weekday < 10 ? 'Hathor' : 'Koiak';
            break;
        default:
            monthStr = "Unknown";
            copticMonth = "Unknown";
    }

    let currentMonth = <h2>{monthStr}</h2>
    let copMonth = <h2>{copticMonth}</h2>

    useEffect(() => {
        makeAPICall();
    }, []);

    useEffect(() => {
        const mediaQuery = window.matchMedia('(max-width: 90rem)');
        const updateCompactCalendar = (event) => {
            setIsCompactCalendar(event.matches);
        };

        setIsCompactCalendar(mediaQuery.matches);
        mediaQuery.addEventListener('change', updateCompactCalendar);

        return () => {
            mediaQuery.removeEventListener('change', updateCompactCalendar);
        };
    }, []);

    useEffect(() => {
        const lengthyTab = document.querySelectorAll('.lengthyTabOutline');
        let tabSquare = document.createElement('div');
        tabSquare.style.width = '1rem';
        tabSquare.style.height = '1rem';
        tabSquare.style.margin = '0';
        tabSquare.style.padding = '0';
        tabSquare.style.background = 'var(--sixthly)';
        tabSquare.style.position = 'absolute';
        tabSquare.style.left = '0';
        tabSquare.style.top = '0';

        if (lengthyTab) {
            lengthyTab.forEach((tab) => {
                let clone001 = tabSquare.cloneNode(true);
                tab.append(clone001);

                let clone002 = clone001.cloneNode(true);
                clone002.style.position = 'absolute';
                clone002.style.width = '1rem';
                clone002.style.height = '1rem';
                clone002.style.margin = '0';
                clone002.style.padding = '0';
                clone002.style.background = 'var(--sixthly)';
                clone002.style.position = 'absolute';
                clone002.style.left = '100%';
                clone002.style.transform = 'translateX(-100%)';
                clone002.style.top = '0';
                tab.append(clone002);
            })
        }
    }, [])

    function formatDateForDisplay(dateObj) {
        let hours = dateObj.getHours().toString().padStart(2, '0');
        let minutes = dateObj.getMinutes().toString().padStart(2, '0');

        let ampm = hours >= 12 ? 'PM' : 'AM';
        hours = hours % 12;
        hours = hours ? hours : 12;

        return `${hours}:${minutes} ${ampm}`;
    }

    function getWeekdayShort(day) {
        if (!day) {
            return '';
        }

        return new Date(currentYear, month, day).toLocaleDateString('en-US', {
            weekday: 'short',
        }).toUpperCase();
    }

    const createEventList = (day, index) => {
        const dayEvents = event.filter((e) => {
            const eventDate = new Date(e.start);

            return (
                eventDate.getDate() === day &&
                eventDate.getMonth() === month &&
                eventDate.getFullYear() === currentYear
            )
        });

        return (
            <div className="eventList" key={index}>
                <div className="calendarDayHeader">
                    {isCompactCalendar && (
                        <div className="calendarWeekday">{getWeekdayShort(day)}</div>
                    )}
                    <div style={{ color: 'var(--thirdly)', fontFamily: "BoucherieBlockBold" }} className="dayNumber">{day}</div>
                </div>

                {dayEvents.length > 0 && (
                    dayEvents.map((evt, eventIndex) => {
                        return (
                            <>
                                <div key={eventIndex} className='dayEvent'>
                                    <h2 style={{ fontSize: 'var(--type-small)', letterSpacing: '0.05rem', color: 'var(--primary)' }}>{evt.title}</h2>
                                    <p>{formatDateForDisplay(evt.start)}</p>
                                </div>
                            </>
                        )
                    }
                    ))}
            </div>
        );
    }

    return (
        <article className="article" style={{ paddingTop: props.height }} >
            <div className="lengthyTabOutline lengthyTabOutlineCentered">
                <span className="calendarHeaderBlock calendarHeaderBlockEnd">{[currentMonth, year]}</span>

                <t>Calendar</t>

                <span className="calendarHeaderBlock calendarHeaderBlockStart">{[copMonth, copticYear]}</span>
            </div>

            <div style={{ display: 'flex', gap: 0, flexDirection: 'column', width: '100%', padding: 'var(--paddingSides)' }}>
                {!isCompactCalendar && (
                    <div className="daysHeader">
                        <h2>Sunday</h2>
                        <h2>Monday</h2>
                        <h2>Tuesday</h2>
                        <h2>Wednesday</h2>
                        <h2>Thursday</h2>
                        <h2>Friday</h2>
                        <h2>Saturday</h2>
                    </div>
                )}

                <div className="calenderContainer">
                    {loading && <div className="calendarStatus">Loading calendar...</div>}
                    {error && <div className="calendarStatus">{error}</div>}
                    {days.map((day, index) => {
                        const isToday = day &&
                            day === weekday &&
                            month === new Date().getMonth() &&
                            currentYear === new Date().getFullYear();

                        return (
                            <div
                                key={day ? `${currentYear}-${month + 1}-${day}` : `empty-${index}`}
                                className={`calendarBox ${day ? '' : 'calendarBoxEmpty'} ${isToday ? 'calendarBoxToday' : ''}`}
                                style={{ position: 'relative', overflow: 'visible' }}
                            >
                                {createEventList(day, index)}
                            </div>
                        )
                    })}
                </div>
            </div>
        </article>
    )
}

export default function init() {
    return (
        <Calendar height="" />
    )
}
