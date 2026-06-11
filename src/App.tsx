import './App.css'
// import type {BlogPostType} from "./types/types.ts";
// import {BlogPost} from "./components/BlogPost.tsx";
import StateExercise from "./components/rickMorty/StateExercise.tsx";
import RickMorty from "./components/rickMorty/RickMorty.tsx";

// const blogPosts: BlogPostType[] = [
//     {
//         id: 1,
//         title: "title1",
//         subtitle: "sub1",
//         content: "content1",
//         author: "famous author",
//     },
//     {
//         id: 2,
//         title: "title2",
//         subtitle: "sub2",
//         content: "content2",
//         author: "another author",
//     },
//     {
//         id: 3,
//         title: "title3",
//         subtitle: "sub3",
//         content: "content3",
//         author: "different author",
//     },
// ]

function App() {

    return (
        <>
            {/*<section id="center">*/}
            {/*    {blogPosts.map((blogPost: BlogPostType) => (*/}
            {/*        <BlogPost {...blogPost} key={blogPost.id}/>*/}

            {/*    ))}*/}
            {/*</section>*/}

            <StateExercise/>
            <RickMorty/>
        </>
    )
}

export default App
