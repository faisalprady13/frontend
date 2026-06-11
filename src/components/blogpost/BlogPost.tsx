// BlogPost.tsx
type BlogPostProps = Readonly<{
    title: string;
    subtitle: string;
    content: string;
    author: string;
}>;

export function BlogPost({
                             title,
                             subtitle,
                             content,
                             author,
                         }: Readonly<BlogPostProps>) {
    return (
        <article style={{border: '1px solid white', padding: '1rem'}}>
            <h2>{title}</h2>
            <h3>{subtitle}</h3>
            <p>{content}</p>
            <p>
                <strong>Autor:</strong> {author}
            </p>
        </article>
    );
}