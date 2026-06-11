import type {Character} from "../../types/types.ts";

function CharacterCard({
                           id,
                           name,
                           image,
                           status,
                           species,
                           type,
                           gender,
                           origin,
                           location,
                           episode,
                       }: Character) {
    return (
        <div style={{border: "1px solid black", padding: "1rem"}}>
            <img src={image} alt={name}/>
            <h2>{name}</h2>
            <p>
                <strong>ID:</strong> {id}
            </p>

            <p>
                <strong>Status:</strong> {status}
            </p>

            <p>
                <strong>Species:</strong> {species}
            </p>

            {type && (
                <p>
                    <strong>Type:</strong> {type}
                </p>
            )}

            <p>
                <strong>Gender:</strong> {gender}
            </p>

            <p>
                <strong>Origin:</strong> {origin.name}
            </p>

            <p>
                <strong>Location:</strong> {location.name}
            </p>

            <p>
                <strong>Episodes:</strong> {episode.length}
            </p>

        </div>
    );
}

export default CharacterCard;