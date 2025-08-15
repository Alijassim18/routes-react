import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { useState } from 'react';

import PageNotFound from './components/404Page/404page'
import NavBar from './components/NavBar/NavBar'
import ListMail from './components/ListPage/ListPage'
import DetailsBox from './components/MailBoxDetails/MailBoxDetails'
import MailNew from './components/MailBoxForm/MailBoxForm'

const App = () => {
  const [mailbox, setMailBox] = useState([
    {
      _id: 1,
      boxSize: 'Small',
      boxOwner: 'Alex',
    },
  ]);

  const addBox = (formData) => {
    const newMailbox = {
      _id: mailbox.length + 1,
      ...formData,
    };
    setMailBox([...mailbox, newMailbox])
  };

  return (
    <Router>
      <NavBar />
      <Routes>
        <Route path="/" element={<main><h1>Post Office</h1></main>} />
        <Route path="/mailboxes" element={<ListMail mailbox={mailbox} />} />
        <Route path="/new-mailbox" element={<MailNew mailbox={mailbox} addNew={addBox} />} />
        <Route path="/mailboxes/:mailboxId" element={<DetailsBox mailbox={mailbox} />} />
        <Route path="*" element={<PageNotFound />} />
      </Routes>
    </Router>
  )
}

export default App