import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
    <div>
      <Link to="/">Home</Link> 
      <Link to="/mailboxes">MailBoxes</Link>
      <Link to="/new-mailbox">New Mail</Link>
    </div>
  );
};

export default NavBar
