import { defineQuery } from "next-sanity";

export const STARTUPS_QUERY =
defineQuery(`*[_type == 'startup' && defined(slug.current) && !defined($search) || title match $search || category match $search || author->name match $search] | order(_createdAt desc) {
    _id, 
    title,
    slug,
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

export const STARTUP_BY_ID_QUERY = 
defineQuery(`*[_type == 'startup' && _id == $id][0]{
    _id, 
    title, 
    description, 
    image,
    _createdAt, 
    author -> {
    _id, 
    username, 
    name, 
    bio
    }, 
    views, 
    category, 
    pitch
}`)

export const VIEW_QUERY =
defineQuery(`*[_type == 'startup' && _id == $id][0]{
    _id, 
    views
}`)