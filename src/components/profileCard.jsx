export default function ProfileCard(props) {
    return (
        <article className="profile-card">
            <h2>{props.name}</h2>
            <h3>{props.role}</h3>
            <p>{props.bio} </p>
            <img src={props.image} alt={props.name} />
            <a href={props.githubUrl}> view github </a>
            <p>{props.college}</p>
        </article>
    )
}
