import React from 'react';
import { useLoaderData } from 'react-router-dom';
import User from '../User/User';

const Users1 = () => {
    const users = useLoaderData();
    console.log(users);

    return (
        <div>
            <h3>This is user1</h3>
            <div>
                {
                    users.map(user => <User key={user.id} user={user}></User>)
                }
            </div>
        </div>
    );
};

export default Users1;