import { NavLink } from 'react-router-dom';
import { useEffect, useState } from 'react'
import clasess from './header.module.scss'
export default function Header() {
    const [posts, setPosts] = useState([])

  useEffect(() => {
    fetch('http://localhost:3000/api/main')
      .then((res) => res.json())
      .then((data) => setPosts(data))
      .catch(console.error)
  }, [])
  return (
    <>
    <header>
        <nav>
            <div className={clasess.container}>
            <div className={clasess.left}>
            {posts.map((post) => (
        <img
          key={post.id}
          src={post.image_url}
          alt=""
          style={{ width: 240 }}
        />
      ))}
            </div>
            <div className={clasess.right}>
            <ul>
                <li><NavLink to="/" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Home</NavLink></li>
                <li><NavLink to="/Page2" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Our Menu</NavLink></li>
                <li><NavLink to="/Page3" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>Gallery</NavLink></li>
                <li><NavLink to="/Page4" className={({isActive}) => isActive ? 'nav-link active' : 'nav-link'}>About Us</NavLink></li>
                <li>More</li>
            </ul>
            </div>
            </div>
        </nav>
    </header>
    </>
)
}