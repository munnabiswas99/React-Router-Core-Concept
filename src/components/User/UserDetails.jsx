import React from 'react';
import { useLoaderData } from 'react-router-dom';

const UserDetails = () => {
    const user = useLoaderData();
    const {website, name} = user;
    return (
        <div>
            <h4>This is from user details</h4>
            <h3>{name}</h3>
            <p>Website: {website}</p>

        </div>
    );
};

export default UserDetails;