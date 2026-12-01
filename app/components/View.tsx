import { client } from '@/sanity/lib/client'
import React from 'react'
import { VIEW_QUERY } from '@/sanity/lib/queries'
import { writeClient } from '@/sanity/lib/write-client'
import { after } from 'next/server'

const View = async ({id}: {id: string}) => {
    const {views: totalViews} = await client
    .withConfig({useCdn: false})
    .fetch(VIEW_QUERY, {id})

    after( async () => await writeClient
    .patch(id)
    .set({views: totalViews + 1})
    .commit())

    
    return (
        <>
            <div className='w-36 h-12 fixed bottom-4 right-4 bg-pink-200 border-3 flex justify-center items-center rounded-lg border-pink-700'>
                <p className='text-xl'>Views: { totalViews }</p>
            </div>
        </>
    )
}

export default View