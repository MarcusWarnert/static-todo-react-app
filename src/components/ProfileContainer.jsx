import React, { useState } from "react";
import ProfileCard from "./ProfileCard";

export default function ProfileContainer() {
    const [profiles, setProfiles] = useState([
        { id: 1, name: "Gemima", age: 28, bio: "Just a girl" },
        { id: 2, name: "Marc-Bob", age: 34, bio: "I'm just a boy with a dream." },
    ]);

    const [form, setForm] = useState({ name: "", age: "", bio: "" });

    return (
        <section className="profile-container">
            <h1>Profiles</h1>

            <div className="profiles-list">
                {profiles.map((p) => (
                    <ProfileCard key={p.id} name={p.name} age={p.age} bio={p.bio} />
                ))}
            </div>
        </section>
    );
}