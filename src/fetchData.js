import { useState, useEffect } from 'react';
import "./App.css";
import "./styleguide.css"

const CHMEETINGS_CHURCH_ID = '4895C97227BEBCDF';

const formatDateParam = (value) => value.toISOString().slice(0, 10);

const buildEventsUrl = (date) => {
    const rangeStart = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const rangeEnd = new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);

    return `/api/chmeetings/Public/Calendar/Events?isPublicPage=true&chId=${CHMEETINGS_CHURCH_ID}&calendars=&start=${formatDateParam(rangeStart)}&end=${formatDateParam(rangeEnd)}`;
};

const extractCollection = (payload) => {
    if (Array.isArray(payload)) return payload;
    if (Array.isArray(payload?.Data)) return payload.Data;
    if (Array.isArray(payload?.events)) return payload.events;
    if (Array.isArray(payload?.data)) return payload.data;
    if (Array.isArray(payload?.result)) return payload.result;
    return [];
};

const normalizeEntry = (item) => {
    const title = item.Title || item.title || item.name || item.eventName || item.subject || item.calendarName;
    const startValue = item.Start || item.start || item.startDate || item.start_date || item.fromDate || item.date;
    const endValue = item.End || item.end || item.endDate || item.end_date || item.toDate || item.date;

    if (!title || !startValue) {
        return null;
    }

    const start = new Date(startValue);
    const end = endValue ? new Date(endValue) : new Date(startValue);

    if (Number.isNaN(start.getTime())) {
        return null;
    }

    return {
        id: item.Id || item.TaskId || `${title}-${startValue}`,
        title,
        start,
        end: Number.isNaN(end.getTime()) ? start : end,
    };
};

const formatDateForDisplay = (dateObj) => {
    let hours = dateObj.getHours().toString().padStart(2, '0');
    let minutes = dateObj.getMinutes().toString().padStart(2, '0');

    let ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12;
    hours = hours ? hours : 12;

    return `${hours}:${minutes} ${ampm}`;
};

export const Cross = (props) => {
    return (
        <svg className="smallIcon" width="15" height="15" viewBox="0 0 61 61" xmlns="http://www.w3.org/2000/svg">
            <path fill={props.fill} d="M45.0618 52.742L36.9946 44.742V37.242H44.5576L53.1291 44.742V37.242L60.6921 30.742L53.1291 24.242V16.742L44.5576 24.242H36.9946V15.742L45.0618 8.24203H36.9946L30.44 0.742035L23.8854 8.24203H15.8181L23.3812 16.742V24.242H16.8265L8.7593 16.742V24.742L0.692078 30.742L8.7593 37.242V44.742L16.8265 37.242H23.3812V44.742L15.8181 52.742H23.8854L30.44 60.742L36.9946 52.742H45.0618Z" />
        </svg>
    )
}

export const Termtab = (props) => {
    return (
        <div className="eventTab" style={{ margin: 0, borderRadius: 'calc(var(--border) * 2)', background: 'none', border: `solid var(--border) ${props.color}`, padding: 'calc(var(--space) / 2)', display: 'grid', gridTemplateColumns: 'repeat(2, auto' }}>
            <Cross fill={props.color} />
            <span>
                <h2 style={{ color: props.color }}>{props.term}</h2>
                <p style={{ color: props.color }}>{props.definition}</p>
            </span>
        </div>
    )
}

export function EventTab(props) {
    return (
        <div className="eventTab" style={props.style}>
            <Cross fill={props.color} />
            <span>
                <h2 style={{ color: props.color }}>{props.title}</h2>
                <p style={{ color: props.color }}>{props.time}</p>
                {props.description && (
                    <p style={{ color: props.color }}>{props.description}</p>
                )}
            </span>
        </div>
    );
}

export function TodaysEventsTab(props) {
    const [events, setEvents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchEvents();
    }, []);

    const fetchEvents = async () => {
        try {
            setLoading(true);
            const today = new Date();
            const response = await fetch(buildEventsUrl(today));

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            const todaysEvents = extractCollection(data)
                .map(normalizeEntry)
                .filter(Boolean)
                .filter((event) => (
                    event.start.getFullYear() === today.getFullYear() &&
                    event.start.getMonth() === today.getMonth() &&
                    event.start.getDate() === today.getDate()
                ))
                .sort((a, b) => a.start - b.start);

            setEvents(todaysEvents);
            setError(null);
        } catch (error) {
            console.error('Error fetching events:', error);
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <EventTab color={props.color} title="Loading events..." time="" />;
    }

    if (error) {
        return <EventTab color={props.color} title={`Error: ${error}`} time="" />;
    }

    if (events.length === 0) {
        return (
            <EventTab color={props.color} title="No events scheduled for today" time="" />
        );
    }

    return (
        <>
            {events.map((event) => {
                return (
                    <EventTab
                        key={event.id}
                        color={props.color}
                        title={event.title}
                        time={formatDateForDisplay(event.start)}
                        style={{ marginBottom: '20px' }}
                    />
                );
            })}
        </>
    )
}

export default function init() {
    return (
        <>
            <TodaysEventsTab color="" />
            <EventTab color="" title="" time="" />
            <Termtab term="" definition="" color="" />
        </>
    );
}
