'use client';

import React from 'react'
import Link from 'next/link';

const SearchReset = () => {
    function reset() {
        const form = document.querySelector('.search-form') as HTMLFormElement
        if (form) form.reset();
    }
    return (
        <button type='reset' className='text-4xl cursor-pointer' onClick={reset}>
            <Link href="/">
                ×
            </Link>
        </button>
    )
}

export default SearchReset