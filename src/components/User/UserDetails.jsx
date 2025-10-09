import React from 'react';
import { useLoaderData, useNavigate } from 'react-router-dom';

const UserDetails = () => {
    const user = useLoaderData();
    const {website, name} = user;

    const navigate = useNavigate();

    const handleNavigate = ()=>{
        navigate('/');
    }

    return (
        <div>
            <h4>This is from user details</h4>
            <h3>{name}</h3>
            <p>Website: {website}</p>
            <button onClick={()=>navigate(-1)}>Go Back</button>
            <button onClick={handleNavigate}>Home</button>

        </div>
    );
};

export default UserDetails;