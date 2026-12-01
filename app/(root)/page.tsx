import SearchBar from '../components/SearchBar'
import IdeaCard from '../components/IdeaCard'
import { STARTUPS_QUERY } from '@/sanity/lib/queries'
import { IdeaCardType } from '../components/IdeaCard'
import { sanityFetch, SanityLive } from '@/sanity/lib/live'

const Home = async ({ searchParams }: { searchParams: Promise<{query?: string}> }) => {
  const query = (await searchParams).query
  const params = {search: query || null}
  const { data: posts } = await sanityFetch({query: STARTUPS_QUERY, params}) as { data: IdeaCardType[] }
  /* const posts = [{
    _createdAt: new Date(),
    views: 12,
    author: {
      _id:1,
      name: 'Gray'
    },
    _id: 1,
    description: 'A short description here',
    image: 'https://picsum.photos/300/175',
    category: 'Photography',
    title: 'Photo Shooting'
  },
  {
    _createdAt: new Date(),
    views: 12,
    author: {
      _id:2,
      name: 'Harry'
    },
    _id: 2,
    description: 'A short description here',
    image: 'https://picsum.photos/300/175',
    category: 'Photography',
    title: 'Photo Shooting'
  },] */
  return (
    <>
      <header className='heading-container pattern'>
          <h1 className='heading'>Share, Gain Exposure<br />and Succeed</h1>
          <h2 className='sub-heading'>Share Ideas, Vote, Grow, Get Noticed and Succeed</h2>
          <SearchBar query={query}/>
      </header>
      <section className='px-[5%] my-8'>
        <h1 className='text-3xl font-bold mb-8'>
          {query? `Search results for ${query}` : 'All Startups'}
        </h1>
        <div className='idea-grid'>
          {posts?.length > 0 ? (
            posts.map((post: IdeaCardType) => (
            <IdeaCard key={post?._id} post={post}/>
          )))
            : (
              <p>No results found.</p>
            )
          }
        </div>
      </section>
      <SanityLive />
    </>
  )
}

export default Home
