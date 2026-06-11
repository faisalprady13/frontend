type SearchBarProps = {
    setSearch: (text: string) => void
}

function SearchBar({setSearch}: SearchBarProps) {
    return (
        <input
            type="text"
            onChange={e => setSearch(e.target.value)}
        />
    );
}

export default SearchBar;