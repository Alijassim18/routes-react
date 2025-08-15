import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
const MailNew = ({ mailbox, addNew }) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    boxSize: 'Small',
    boxOwner: ''
  });

  const handleSubmit = (event) => {
    event.preventDefault()
    addNew(formData);
    navigate('/mailboxes')
  };

  const handleChange = (event) => {
    setFormData({ ...formData, [event.target.name]: event.target.value })
  };

  return (
    <>
      <h1>New Mailbox</h1>
      <form onSubmit={handleSubmit}>
        <label htmlFor="boxOwner">Enter a boxholder</label>
        <input type="text" name="boxOwner" id="boxOwner" onChange={handleChange} value={formData.boxOwner} />
        <label htmlFor="boxSize">Select box size</label>
        <select name="boxSize" id="boxSize" onChange={handleChange} value={formData.boxSize}>
          <option value="Small">Small</option>
          <option value="Medium">Medium</option>
          <option value="Large">Large</option>
        </select>
        <input type="submit" value="Submit" />
      </form>
    </>
  );
};

export default MailNew
