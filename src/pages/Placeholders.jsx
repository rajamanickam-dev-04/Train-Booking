import React from 'react';

const Placeholder = ({ title }) => (
    <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h1>{title}</h1>
        <p>Coming Soon</p>
    </div>
);

// Exports
export const TicketDetails = () => <Placeholder title="Ticket Details" />;
export const Login = () => <Placeholder title="Login" />;
export const Signup = () => <Placeholder title="Sign Up" />;
export const Help = () => <Placeholder title="Help & Support" />;
