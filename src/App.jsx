import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import {Route, Routes } from 'react-router'
import Navbar from './components/Navbar/Navbar'
import MailboxList from './components/MailboxList/MailboxList'
import MailboxForm from './components/MailboxForm/MailboxForm'
import MailboxDetails from './components/MailboxDetails/MailboxDetails'

function App() {
  const [mailboxes, setMailboxes] = useState([])

  const addBox = (newMailboxData) => {
    const newMailbox = {
      _id: mailboxes.length + 1,
      ...newMailboxData,
    }
    setMailboxes([...mailboxes,newMailbox])
  }

  return (
    <>
      <Navbar />

      <Routes>
        <Route path = "/" element = {
          <main>
            <h1>Post Office</h1>
            </main>
            }
            />

            <Route path ="/mailboxes" element={<MailboxList mailboxes={mailboxes} />} />

            <Route path ="/new-mailbox" element = {<MailboxForm addBox={addBox} />} />

            <Route path = "/mailboxes/:mailboxId" element = {<MailboxDetails mailboxes={mailboxes}/>} />

      </Routes>
    </>
  )
}

export default App
