import { formatDate } from "@/lib/utils"
import { Startup, Author } from "@/sanity.types"
import { Icon } from "@iconify/react"
import Link from "next/link"

export type IdeaCardType = Omit<Startup, "author"> & {author?: Author}   

const IdeaCard = ({post}: {post: IdeaCardType}) => {
    const {_createdAt, views, author, _id, description, image, category, title} = post
    return (
        <div className='idea-card'>
            <div className="flex-between w-full mb-4">
                <p className="bg-pink-200 px-4 py-1 rounded-full">{ formatDate(_createdAt) }</p>
                <p className="flex gap-2 items-center text-xl"><Icon icon="majesticons:eye-line" className="text-pink-600" width={28} height={28}/> { views }</p>
            </div>
            <Link href={`/users/${author?._id}`} className="w-fit hover:underline">
                <h1 className="cursor-pointer">{ author?.name }</h1>
            </Link>
            <h1 className="text-2xl font-lobster font-semibold mb-4 line-clamp-1">{ title }</h1>
            <p className="line-clamp-2">{ description }</p>
            <img src={image} alt="placeholder" className="my-4 w-full rounded-xl h-50"/>
            <div className="flex-between">
                <Link href={`/?query=${category?.toLowerCase()}`}>
                    <p>{ category }</p>
                </Link>
                <Link href={`/startup/${_id}`}>
                    <button className="px-3 py-1 bg-black text-white rounded-full cursor-pointer hover:bg-gray-800 transition duration-200">
                        Details
                    </button>
                </Link>
            </div>
        </div>
    )
}

export default IdeaCard