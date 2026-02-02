
import {useParams} from 'react-router-dom'

const MailboxDetails = ({ mailboxes }) => {
    const {mailboxId} = useParams()

    const mailbox = mailboxes.find(
        (box) => box._id === Number(mailboxId)
    )

    if(!mailbox){
        return <h2>Mailbox Not Found!</h2>
    }

  return (
    <main>
        <h2>Mailbox {mailbox._id}</h2>
        <p>Owner: {mailbox.boxOwner}</p>
        <p>Size: {mailbox.boxSize}</p>
    </main>
  )
}

export default MailboxDetails