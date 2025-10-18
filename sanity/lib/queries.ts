import { defineQuery } from "next-sanity";

export const STARTUPS_QUERY =
defineQuery(`*[_type == 'startup' && defined(slug.current)] | order(_createdAt desc) {
    _id, 
    title, 
    description, 
    image,
    _createdAt, 
    author -> {
    _id, 
    name, 
    bio
    }, 
    views, 
    category
}`)