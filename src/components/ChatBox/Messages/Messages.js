import React, { useEffect } from 'react';

// Components
import Message from './Message/Message';
import Post_Message from './Message/Post_Message';

const Messages = ({ 
    chatData, 
    messages, 
    name, 
    chatAvatar, 
    otherChatUserId,
    showTopSpinner,
    loadMoreDelay
}) => {

    useEffect(() => {

        // Scroll to the bottom of messages when a new message is added
        if(messages.length > 0) scrollToBottom();

    }, [messages.length, showTopSpinner, loadMoreDelay])

    let messagesEnd;

    const scrollToBottom = () => {

        // Scroll the messagesEnd element (ref) into view with smooth behavior
        messagesEnd.scrollIntoView({ behavior: "smooth" });
    }

    let messages_list = [];

    for (let i = 0; i < messages.length; i++) {
        let pushIndex = messages.length - 1;
        
        if(messages[pushIndex - i].postId) {
            messages_list.push(
                <div key={messages[pushIndex - i]._id}>
                    <Post_Message chatData={chatData} message={messages[pushIndex - i]} name={name} chatAvatar={chatAvatar} otherChatUserId={otherChatUserId} scrollToBottom={scrollToBottom} />
                </div>
            )
        } else{
            messages_list.push(
                <div key={messages[pushIndex - i]._id}>
                    <Message chatData={chatData} message={messages[pushIndex - i]} name={name} chatAvatar={chatAvatar} otherChatUserId={otherChatUserId} scrollToBottom={scrollToBottom} />
                </div>
            )
        }
    }

    return (
        <div className="messages">
            
            {/* Render individual messages */}
            {messages_list}

            {/* Scroll to bottom */}
            <div style={{ float:"left", clear: "both" }}
                ref={(el) => { messagesEnd = el }}>
            </div>
        </div>
    )
}

export default Messages;