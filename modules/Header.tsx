import Link from "next/link"

const Header = () => {
  return (
    <div>
        <ul>
            <Link href={"/"}>Home</Link>
            <Link href={"about"}>About</Link>
            <Link href={"services"}>Home</Link>
        </ul>
    </div>
  )
}

export default Header