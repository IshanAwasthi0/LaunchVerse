import Link from 'next/link'
import React from 'react'
import { auth, signIn, signOut } from '@/auth'


const Navbar = async () => {
    const session = await auth()
    return (
        <>
            <header className='p-4 bg-white shadow-lg h-15 flex items-center'>
                <nav className='w-full flex justify-between items-center'>
                    <Link href="/">
                        <span className='text-pink-600 text-xl'>Launch</span>
                        <span className='text-black text-xl'>Verse</span>
                    </Link>
                    <div className='flex gap-8 items-center'>
                        {session && session?.user ?  (
                            <>
                                <Link href="/startup/create">
                                    <span className='nav-btn'>Create</span>
                                </Link>

                                <form action={async () => {
                                    "use server";
                                    await signOut({ redirectTo: "/" })
                                }}>
                                    <button type='submit' className='nav-btn'>Logout</button>
                                </form>

                                <Link href={`/user/${session?.user?.id}`}>
                                    <span className='nav-btn'>{ session?.user?.name }</span>
                                </Link>
                            </>
                        ) : (
                            <form action={async () => {
                                "use server";
                                await signIn('github')
                            }}>
                                <button type='submit' className='nav btn'>
                                    Login
                                </button>
                            </form>
                        )}
                    </div>
                </nav>
            </header>
        </>
    )
}

export default Navbar