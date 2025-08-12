import React, { useEffect } from 'react'
import { useRef, useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { v4 as uuidv4 } from 'uuid';

const Manager = () => {
    const ref = useRef()
    const passwordRef = useRef()
    const [form, setForm] = useState({ site: "", username: "", password: "" })
    const [passwordArray, setpasswordArray] = useState([])
    useEffect(() => {
        let passwords = localStorage.getItem("Passwords")
        let passwordsArray;
        if (passwords) {
            setpasswordArray(JSON.parse(passwords))
        }

    }, [])

    const copyText = (text) => {
        toast('Copied to Clipboard', {
            position: "top-right",
            autoClose: 5000,
            hideProgressBar: false,
            closeOnClick: false,
            pauseOnHover: true,
            draggable: true,
            progress: undefined,
            theme: "dark",

        });
        navigator.clipboard.writeText(text)
    }


    const showPassword = () => {
        passwordRef.current.type = "text"
        console.log(ref.current.src);
        if (ref.current.src.includes("icons/crossEye.png")) {
            ref.current.src = "icons/eye.png";
            passwordRef.current.type = "Password"
        }
        else {
            ref.current.src = "icons/crossEye.png";
            passwordRef.current.type = "text"
        }

    }
    const savePassword = () => {

        

            setpasswordArray([...passwordArray, { ...form, id: uuidv4() }])
            localStorage.setItem("Passwords", JSON.stringify([...passwordArray, { ...form, id: uuidv4() }]))
            console.log(...passwordArray, form)
            setForm({ site: "", username: "", password: "" })
            toast('Password Saved !', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",

            });
        


    }

    const deletePassword = (id) => {
        console.log("Deleting password with id ", id)
        let c = confirm("Do you really want to delete this password!!")
        if (c) {

            setpasswordArray(passwordArray.filter(item => item.id !== id))
            localStorage.setItem("Passwords", JSON.stringify(passwordArray.filter(item => item.id !== id)))
            toast('Password Deleted!', {
                position: "top-right",
                autoClose: 5000,
                hideProgressBar: false,
                closeOnClick: false,
                pauseOnHover: true,
                draggable: true,
                progress: undefined,
                theme: "dark",

            });
        }
    }

    const editPassword = (id) => {
        console.log("Editing password with id ", id)
        setForm(passwordArray.filter(i => i.id === id)[0])

        setpasswordArray(passwordArray.filter(item => item.id !== id))
        // localStorage.setItem("passwords", JSON.stringify([...passwordArray, form]))
        // console.log(...passwordArray, form)
    }


    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }
    return (
        <>
            <ToastContainer
                position="top-right"
                autoClose={5000}
                hideProgressBar={false}
                newestOnTop={false}
                closeOnClick={false}
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="light"
                transition="Bounce"
            />
            {/* Same as */}
            <ToastContainer />
            <div className="absolute inset-0 -z-10 h-full w-full bg-white bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px]"><div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-green-400 opacity-20 blur-[100px]"></div></div>
            <div className='p-2 pt-3 md:mycontainer min-h-[81.2vh]' >
                <h1 className='text-4xl font-bold text-center'>
                    <span className='text-green-700'>/&lt;</span>
                    <span>Pass</span><span className='text-green-500'>OP/&gt;</span>

                </h1>
                <p className='text-green-900 text-lg text-center'>Your own password manager</p>
                <form
                    onSubmit={(e) => {
                        e.preventDefault(); // page reload na ho
                        savePassword();
                    }}
                    className="flex flex-col p-4 text-black gap-9 items-center"
                >
                    <input value={form.site} onChange={handleChange} placeholder='Enter website URL' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name='site' id='inputSite' required />
                    <div className='flex flex-col md:flex-row w-full justify-between gap-8 ' >
                        <input value={form.username} onChange={handleChange} placeholder='Enter UserName' className='rounded-full border border-green-500 w-full p-4 py-1' type="text" name='username' id='inputUserName' required />
                        <div className="relative">
                            <input ref={passwordRef} value={form.password} onChange={handleChange} placeholder='Enter Password' className='rounded-full border border-green-500 w-full p-4 py-1' type="password" name='password' autoComplete='current-password
                            ' id='inputPassword' required />
                            <span className='absolute right-[3px] top-[4px] cursor-pointer' onClick={showPassword}>
                                <img ref={ref} className='p-1 h-8 rounded-full' src="icons/eye.png" alt="eye" />

                            </span>
                        </div>

                    </div>

                    <button type="submit" className=' gap-2 flex justify-center items-center bg-green-400  rounded-full px-8 py-2 w-fit hover:bg-green-300 border border-green-900 '>

                        <lord-icon
                            src="https://cdn.lordicon.com/sbnjyzil.json"
                            trigger="hover">
                        </lord-icon>
                        Save Password
                    </button>

                </form>
                <div className='passwords'>
                    <h2 className='font-bold text-2xl py-4'>Your Passwords</h2>
                    {passwordArray.length === 0 && <div>No password to show</div>}
                    {passwordArray.length != 0 && <table className="table-auto w-full rounded-md overflow-hidden
                     mb-2 ">
                        <thead className='bg-green-800 text-white'>
                            <tr>
                                <th className='py-2'>Site</th>
                                <th className='py-2'>Username</th>
                                <th className='py-2'>Password</th>
                                <th className='py-2'>Actions</th>
                            </tr>
                        </thead>
                        <tbody className='bg-green-100'>
                            {passwordArray.map((item, index) => {
                                return <tr key={index}>
                                    <td className=' py-2 border border-white text-center w-32'><a href={item.site} target='_blank'>{item.site}</a>
                                        <lord-icon
                                            src="https://cdn.lordicon.com/evxithfv.json"
                                            trigger="hover"
                                            className="lordiconcopy h-5 pt-1 left-1 cursor-pointer" onClick={() => { copyText(item.site) }}
                                        >
                                        </lord-icon>

                                    </td>
                                    <td className=' py-2 border border-white text-center w-32'>{item.username}
                                        <lord-icon
                                            src="https://cdn.lordicon.com/evxithfv.json"
                                            trigger="hover"
                                            className=" lordiconcopy h-5 pt-1 left-1 cursor-pointer" onClick={() => { copyText(item.username) }}
                                        >
                                        </lord-icon>
                                    </td>
                                    <td className=' py-2 border border-white text-center w-32'>{item.password}
                                        <lord-icon
                                            src="https://cdn.lordicon.com/evxithfv.json"
                                            trigger="hover"
                                            className="lordiconcopy h-5 pt-1 left-1 cursor-pointer}" onClick={() => { copyText(item.password) }}
                                        >
                                        </lord-icon>
                                    </td>
                                    <td className=' py-2 border border-white text-center w-32'>
                                        <span className='cursor-pointer mx-1' onClick={() => { editPassword(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/fikcyfpp.json"
                                                trigger="hover"
                                                style={{ "width": "25px", "height": "25px" }}>
                                            </lord-icon>
                                        </span>
                                        <span className='cursor-pointer mx-1' onClick={() => { deletePassword(item.id) }}>
                                            <lord-icon
                                                src="https://cdn.lordicon.com/jzinekkv.json"
                                                trigger="hover"
                                                style={{ "width": "25px", "height": "25px" }}>
                                            </lord-icon>
                                        </span>
                                    </td>
                                </tr>
                            })}


                        </tbody>
                    </table>}

                </div>
            </div >

        </>
    )
}

export default Manager 