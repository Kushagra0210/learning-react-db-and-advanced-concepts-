import ProfileCard from "./components/profileCard";
export default function App() {
  const name = "Kushagra";
  return (
    <main>
      <ProfileCard
        name="Kushagra Saxena"
        role="React learner"
        college="MAIT"
        bio="I enjoy solving dsa problems "
        image="./profile.jpeg"
        githuburl="https://github.com/Kushagra0210"
      />
      <h1>
        {name}
      </h1>
      <p> I am learning React </p>
    </main >
  )
}
