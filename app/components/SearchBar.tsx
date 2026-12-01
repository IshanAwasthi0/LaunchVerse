import React from 'react'
import Form from "next/form";
import SearchReset from './SearchReset';
import { Icon } from "@iconify/react";

const SearchBar = ({query}: {query?: string}) => {
    return (
        <Form
        action='/'
        scroll={false}
        className='search-form relative'
        >
            <input type="text"
            name='query'
            defaultValue={query}
            placeholder='Search startups'
            className='search-bar'/>
            <div className='absolute top-2 right-2'>
                <div className='flex gap-4 items-center'>
                    {query && <SearchReset />}
                    <button type='submit' className='search-btns'><Icon icon="fa:search" /></button>
                </div>
            </div>
        </Form>
    )
}

export default SearchBar