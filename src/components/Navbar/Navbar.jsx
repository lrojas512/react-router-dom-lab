import { Link } from 'react-router-dom'

const Navbar = () => {
    return (
        <nav>
            <Link to = "/">Home</Link>
            {' | '}
            <Link to = "/mailboxes">Mailboxes</Link>
            {' | '}
            <Link to = "/new-mailbox">New Mailboxes</Link>
        </nav>
    )
}

export default Navbar