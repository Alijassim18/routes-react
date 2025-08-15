import { Link } from 'react-router-dom'

const ListMail = ({ mailbox }) => {
  return (
    <>
      <h1>Mailbox List</h1>
      <ul>
        {mailbox.map((box) => (
          <li key={box._id}>
            <Link to={`/mailboxes/${box._id}`}>Mailbox {box._id}</Link>
          </li>
        ))}
      </ul>
    </>
  );
};

export default ListMail
