import { useParams } from 'react-router-dom'

const DetailsBox = ({ mailbox }) => {
  const { mailboxId } = useParams()
  const selectedBox = mailbox.find((box) => box._id === Number(mailboxId))
  return (
    <>
      <h2>Mailbox Details</h2>
      <p>Box Number: {selectedBox._id}</p>
      <p>Owner: {selectedBox.boxOwner}</p>
      <p>Size: {selectedBox.boxSize}</p>
    </>
  );
};

export default DetailsBox
