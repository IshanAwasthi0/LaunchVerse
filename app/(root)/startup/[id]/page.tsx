import { client } from '@/sanity/lib/client'
import { STARTUP_BY_ID_QUERY } from '@/sanity/lib/queries'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import markdownit from "markdown-it";
import { Suspense } from 'react';
import View from '@/app/components/View';

const page = async ({params}: {params: {id: string}}) => {
    const md = markdownit();
    const id = (await params).id

    const post = await client.fetch(STARTUP_BY_ID_QUERY, { id })

    if (!post) return notFound();

    const parsedcontent = md.render(post?.pitch || "")

    return (
        <>
            <header className='heading-container !h-100 pattern'>
                <h1 className='heading'>{ post.title }</h1>
                <h2 className='sub-heading max-w-160 text-center'>{ post.description }</h2>
            </header>
            <section className='px-[16%] my-12'>
                <div className='w-full h-120 overflow-hidden flex align-bottom rounded-2xl'>
                    <img src={post.image} alt=""  className='w-full'/>
                </div>
                <section className='mx-[10%]'>
                    <div className='flex-between items-center my-6'>
                        <Link href={`/users/${post.author._id}`}>
                            <p className='text-2xl font-bold'>{ post.author.name }</p>
                            <p className='text-2xl text-slate-600'>@{ post.author.username }</p>
                        </Link>
                        <h1 className='bg-pink-200 px-4 h-12 rounded-full text-2xl flex justify-center items-center'>{ post.category }</h1>
                    </div>
                    <h3 className='text-3xl font-bold'>Pitch details</h3>
                    {parsedcontent? 
                        (<article 
                        dangerouslySetInnerHTML={{__html: parsedcontent}}
                        />): (
                            <p>No details provided.</p>
                        )
                    }
                </section>
            </section>
                    <Suspense>
                        <View id={id} />
                    </Suspense>
        </>
    )
}

export default page