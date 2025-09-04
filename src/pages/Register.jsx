import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { UserContext } from "../content/UserContext"

function Register() {

    const [forminfo, setforminfo] = useState(
        {
            name: "",
            phoneno: "",
            email: "",
            password: "",
            company: "",
            agency: ""
        }
    );

    const { setUser } = useContext(UserContext);
    const Navigate = useNavigate();

    const eventChange = (e) => {
        setforminfo({ ...forminfo, [e.target.name]: e.target.value });
    };

    const eventRegister = (e) => {
        e.preventDefault();

        setUser(
            {
                name: forminfo.name,
                email: forminfo.email,
            }
        );

        Navigate("/Account");
    };

    const isFormValid =
        forminfo.name &&
        forminfo.phoneno &&
        forminfo.email &&
        forminfo.password &&
        forminfo.company;

    return (
        <div className='flex items-center justify-center h-screen bg-white'>
            <div className='max-w-sm w-full bg-[#f9f5ff] rounded-lg p-8 border border-gray-200 shadow-md'>
                <h2 className='text-2xl font-bold mb-8 text-gray-900'>
                    Create your PopX account
                </h2>


                <form onSubmit={eventRegister} className='space-y-5'>
                    <div>
                        <label className="block text-sm font-medium text-purple-600">
                            Full Name<span className='text-red-600'>*</span>
                        </label>
                        <input
                            type='text'
                            name='name'
                            value={forminfo.name}
                            onChange={eventChange}
                            placeholder='Your Name'
                            className='mt-1 w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 outline-none'
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-purple-600">
                            Phone No.<span className='text-red-600'>*</span>
                        </label>
                        <input
                            type='text'
                            name='phoneno'
                            value={forminfo.phoneno}
                            onChange={eventChange}
                            placeholder='Phone'
                            className='mt-1 w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 outline-none'
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-purple-600">
                            Email address<span className='text-red-600'>*</span>
                        </label>
                        <input
                            type='email'
                            name='email'
                            value={forminfo.email}
                            onChange={eventChange}
                            placeholder='Email'
                            className='mt-1 w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 outline-none'
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-purple-600">
                            Password<span className='text-red-600'>*</span>
                        </label>
                        <input
                            type='password'
                            name='password'
                            value={forminfo.password}
                            onChange={eventChange}
                            placeholder='Password'
                            className='mt-1 w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 outline-none'
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-purple-600">
                            Company Name
                        </label>
                        <input
                            type='text'
                            name='company'
                            value={forminfo.company}
                            onChange={eventChange}
                            placeholder='Company name'
                            className='mt-1 w-full border rounded px-3 py-2 text-sm focus:ring-2 focus:ring-purple-500 outline-none'
                            required
                        />
                    </div>

                    <div>
                        <p>
                            Are you an Agency?<span className='text-red-600'>*</span>
                        </p>
                        <div className='flex space-x-6 mt-2'>
                            <label className='flex items-center space-x-2'>
                                <input
                                    type='radio'
                                    name='agency'
                                    value="yes"
                                    checked={forminfo.agency === "yes"}
                                    onChange={eventChange}
                                    className='accent-purple-600'
                                />
                                <span>Yes</span>
                            </label>

                            <label className='flex items-center space-x-2'>
                                <input
                                    type='radio'
                                    name='agency'
                                    value="no"
                                    checked={forminfo.agency === "no"}
                                    onChange={eventChange}
                                    className='accent-purple-600'
                                />
                                <span>No</span>
                            </label>

                        </div>
                    </div>

                    <button
                        type='submit'
                        disabled={!isFormValid}
                        className={`w-full py-2 rounded text-white font-medium transition
                        ${isFormValid ? "bg-purple-600 hover:bg-purple-700" : "bg-purple-300 cursor-not-allowed"
                            }`}
                    >
                        Create Account
                    </button>
                </form>
            </div>
        </div>

    );



}

export default Register