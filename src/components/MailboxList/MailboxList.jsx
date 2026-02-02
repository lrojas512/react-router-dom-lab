import React from 'react'
import { Link } from 'react-router-dom'

const MailboxList = ({ mailboxes }) => {
  return (
    <main>
        <h2>Mailboxes</h2>
        <section>
            {mailboxes.map((box) =>(
                <Link key={box._id} to={`/mailboxes/${box._id}`}>
                    <div className="mailbox">
                        <h3>Mailbox {box._id}</h3>
                    </div>
                </Link>
            ))}
        </section>
    </main>
  )
}

export default MailboxList