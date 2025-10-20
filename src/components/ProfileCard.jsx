export default function ProfileCard({ name = "Name", age = "No Age Given", bio = "No Bio Given." }) {
    return (
        <article className="profile-card">
            <h2 className="profile-name">{name}</h2>
            <p className="profile-age">Age: {age}</p>
            <p className="profile-bio">Bio: {bio}</p>
        </article>
    );
}