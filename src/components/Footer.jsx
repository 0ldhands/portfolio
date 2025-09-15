import '../css/style.css'
import { SocialIcon } from 'react-social-icons'
import { FaFacebookF, FaEnvelope , FaLinkedinIn, FaGithub } from "react-icons/fa";

const Footer = () => {
  return (
    <div
  style={{
    display: "flex",
    justifyContent: "center",
    padding: "20px",
    background: "#111",
  }}
>
  <ul
    style={{
      display: "flex",
      listStyle: "none",
      padding: 0,
      margin: 0,
      gap: "40px", // spacing between items
    }}
  >
    <li style={{ display: "flex", alignItems: "center", gap: "10px", color: "#fff" }}>
      <FaEnvelope size={20} />
      <span style={{cursor:"pointer"}}>iamkevinp11@gmail.com</span>
    </li>
    <li style={{ display: "flex", alignItems: "center", gap: "10px", color: "#fff" }}>
      <FaFacebookF size={20} />
      <span style={{cursor:"pointer"}}>kevin</span>
    </li>
    <li style={{ display: "flex", alignItems: "center", gap: "10px", color: "#fff" }}>
      <FaGithub size={20} />
      <span style={{cursor:"pointer"}}>0ldhands</span>
    </li>
    <li style={{ display: "flex", alignItems: "center", gap: "10px", color: "#fff" }}>
      <FaLinkedinIn size={20} />
      <span style={{cursor:"pointer"}}>kevin P</span>
    </li>
  </ul>
</div>

  )
}

export default Footer