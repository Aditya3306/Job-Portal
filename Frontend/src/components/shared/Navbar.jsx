import React, { useState } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Button } from '../ui/button'
import { Avatar, AvatarImage } from '../ui/avatar'
import { LogOut, User2, Menu, X } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import axios from 'axios'
import { USER_API_END_POINT } from '@/utils/constant'
import { setUser } from '@/redux/authSlice'
import { toast } from 'sonner'

const Navbar = () => {
    const { user } = useSelector(store => store.auth)
    const dispatch = useDispatch()
    const navigate = useNavigate()
    const [menuOpen, setMenuOpen] = useState(false)

    const logoutHandler = async () => {
        try {
            const res = await axios.get(`${USER_API_END_POINT}/logout`, { withCredentials: true })
            if (res.data.success) {
                dispatch(setUser(null))
                navigate('/')
                toast.success(res.data.message)
            }
        } catch (error) {
            console.log(error)
            toast.error(error.response?.data?.message || "Logout failed")
        }
    }

    return (
        <div className='bg-white shadow-md'>
            <div className='flex items-center justify-between mx-auto max-w-7xl h-16 px-4 sm:px-6 lg:px-8'>
                {/* Logo */}
                <h1 className='text-2xl font-bold text-gray-800'>
                    Job<span className='text-[#F83002]'>Portal</span>
                </h1>

                {/* Desktop Links + Auth */}
                <div className='hidden sm:flex items-center gap-8'>
                    <ul className='flex font-medium items-center gap-5 text-gray-700'>
                        {
                            user && user.role === 'recruiter' ? (
                                <>
                                    <li><Link to="/admin/companies" className="hover:text-purple-700 transition">Companies</Link></li>
                                    <li><Link to="/admin/jobs" className="hover:text-purple-700 transition">Jobs</Link></li>
                                </>
                            ) : (
                                <>
                                    <li><Link to="/" className="hover:text-purple-700 transition">Home</Link></li>
                                    <li><Link to="/jobs" className="hover:text-purple-700 transition">Jobs</Link></li>
                                    <li><Link to="/browse" className="hover:text-purple-700 transition">Browse</Link></li>
                                </>
                            )
                        }
                    </ul>

                    {!user ? (
                        <div className='flex items-center gap-2'>
                            <Link to="/login"><Button variant="outline" className='cursor-pointer'>Login</Button></Link>
                            <Link to="/signup"><Button className="bg-[#6A38C2] hover:bg-[#5b30a6] cursor-pointer">Signup</Button></Link>
                        </div>
                    ) : (
                        <Popover>
                            <PopoverTrigger asChild>
                                <Avatar className="cursor-pointer w-9 h-9">
                                    <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
                                </Avatar>
                            </PopoverTrigger>
                            <PopoverContent className="w-64">
                                <div>
                                    <div className='flex gap-2 items-center mb-3'>
                                        <Avatar className="w-9 h-9">
                                            <AvatarImage src={user?.profile?.profilePhoto} alt="@shadcn" />
                                        </Avatar>
                                        <div>
                                            <h4 className='font-medium truncate'>{user?.fullname}</h4>
                                            <p className='text-sm text-gray-500 truncate'>{user?.profile?.bio}</p>
                                        </div>
                                    </div>
                                    <div className='flex flex-col gap-2 text-gray-600'>
                                        {user.role === 'student' && (
                                            <Link to="/profile" className='flex items-center gap-2 hover:text-purple-700 transition'>
                                                <User2 /> View Profile
                                            </Link>
                                        )}
                                        <button onClick={logoutHandler} className='flex items-center gap-2 text-red-600 hover:text-red-700 transition'>
                                            <LogOut /> Logout
                                        </button>
                                    </div>
                                </div>
                            </PopoverContent>
                        </Popover>
                    )}
                </div>

                {/* Mobile Hamburger */}
                <div className='sm:hidden'>
                    <button onClick={() => setMenuOpen(!menuOpen)} className='p-2 rounded-md hover:bg-gray-100 transition'>
                        {menuOpen ? <X className='w-6 h-6 text-gray-800' /> : <Menu className='w-6 h-6 text-gray-800' />}
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            {menuOpen && (
                <div className='sm:hidden px-4 pb-4 bg-white shadow-inner rounded-b-xl'>
                    <ul className='flex flex-col gap-3 text-gray-700 font-medium'>
                        {
                            user && user.role === 'recruiter' ? (
                                <>
                                    <li><Link to="/admin/companies" onClick={() => setMenuOpen(false)}>Companies</Link></li>
                                    <li><Link to="/admin/jobs" onClick={() => setMenuOpen(false)}>Jobs</Link></li>
                                </>
                            ) : (
                                <>
                                    <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
                                    <li><Link to="/jobs" onClick={() => setMenuOpen(false)}>Jobs</Link></li>
                                    <li><Link to="/browse" onClick={() => setMenuOpen(false)}>Browse</Link></li>
                                </>
                            )
                        }
                    </ul>

                    {!user ? (
                        <div className='flex gap-2 mt-3'>
                            <Link to="/login" onClick={() => setMenuOpen(false)}><Button variant="outline" size="sm">Login</Button></Link>
                            <Link to="/signup" onClick={() => setMenuOpen(false)}><Button size="sm" className="bg-[#6A38C2] hover:bg-[#5b30a6]">Signup</Button></Link>
                        </div>
                    ) : (
                        <div className='flex flex-col gap-2 mt-3'>
                            {user.role === 'student' && (
                                <Link to="/profile" onClick={() => setMenuOpen(false)} className='flex items-center gap-2 hover:text-purple-700 transition'>
                                    <User2 /> View Profile
                                </Link>
                            )}
                            <button onClick={() => { logoutHandler(); setMenuOpen(false) }} className='flex items-center gap-2 text-red-600 hover:text-red-700 transition'>
                                <LogOut /> Logout
                            </button>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}

export default Navbar
