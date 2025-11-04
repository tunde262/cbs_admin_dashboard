import React, { useState, useEffect } from 'react'
import PropTypes from 'prop-types'

// Redux
import { connect } from 'react-redux';

// Actions
import { toggleUserModal, toggleBlockedUserModal } from '../../../../actions/navActions';

// Components
import InputTag from '../../../common/InputTag/InputTag';

const Email_Headers_Block = ({
    email_queue,
    onChange,
    formData,
    setFormData,
    toggleUserModal,
    toggleBlockedUserModal,
    switchChange
}) => {

    const {
        to,
        block,
        subject,
        header_1,
        to_everyone
    } = formData;

    // Email info
    const [itemTags, setItemTags] = useState([]);

    const [blockedTags, setBlockedItemTags] = useState([]);

    // Toggles
    const [toEveryone_Toggle, setToEveryone_Toggle] = useState(false);
    

    useEffect(() => {

        setEmailTags();
        setBlockedEmailTags();
        
    }, [email_queue.email_doc]);

    useEffect(() => {
        setToggle();
    }, []);


    const {
        visible,
    } = formData;

    const setToggle = () => {
        if(email_queue?.email_doc) {
            if (!email_queue.loading && email_queue.email_doc) {
                setFormData({ ...formData, [to_everyone]: email_queue.email_doc.to_everyone });
            }
        }
    }

    const setEmailTags = () => {
        if(email_queue?.email_doc) {
            if (!email_queue.loading && email_queue?.email_doc) {
                loadItemTags(email_queue?.email_doc.send_to)
            }
        }
    }

    const setBlockedEmailTags = () => {
        if(email_queue?.email_doc) {
            if (!email_queue.loading && email_queue?.email_doc) {
                loadBlockedItemTags(email_queue?.email_doc.blocked_emails)
            }
        }
    }

    const onAddItemTag = (tag) => {
        setItemTags([...itemTags, tag]);
        // filterItems(tag);
    }

    const loadItemTags = (tags) => {
        setItemTags(tags);
    }

    const onDeleteItemTag = (tag) => {
        // alert(`deleting ${tag}`);
        let remainingTags = itemTags.filter ((t) => {
        return (t !== tag);
        });
        setItemTags([...remainingTags]);
        // unFilterItems(tag);
    }

    // ---- Blocked Emails Input Tags Logic ----

    const onAddBlockedItemTag = (tag) => {
        setBlockedItemTags([...blockedTags, tag]);
        // filterItems(tag);
    }

    const loadBlockedItemTags = (tags) => {
        setBlockedItemTags(tags);
    }

    const onDeleteBlockedItemTag = (tag) => {
        // alert(`deleting ${tag}`);
        let remainingTags = blockedTags.filter ((t) => {
        return (t !== tag);
        });
        setBlockedItemTags([...remainingTags]);
        // unFilterItems(tag);
    }
    
    return (
        <div className="content-box" style={{padding:'1rem 10px', display:'flex', flexDirection:'column', alignItems:'flex-start', justifyContent:'center'}}>
            {/* <div style={{width:'100%', margin:'10px 0', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                <p style={{color:'#808080', margin:'0 0 5px 5px'}}>To:</p>
                <div onClick={toggleUserModal} style={{width: '100%'}}>
                    <input
                        type="number"
                        name="to"
                        className="input_line"
                        placeholder="Send to.."
                        value={to}
                        onChange={e => onChange(e)}
                        style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                    />
                </div>
            </div> */}
            <div style={{width:'100%', margin:'10px 0', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                <p style={{color:'#808080', margin:'0 0 5px 5px'}}>To:</p>
                <div onClick={toggleUserModal} style={{width: '100%'}}>
                    <InputTag  
                        onAddTag ={onAddItemTag}
                        onDeleteTag = {onDeleteItemTag}
                        defaultTags={itemTags}
                        placeholder="Send to.."
                    />
                </div>
                
            </div>

            {/* Send To_Everyone Checkbox */}
            <div style={{boxSizing:'border-box', marginBottom:'17px'}}>
                <div className='register_checkBox_container'>
                    <input 
                        style={{cursor:'pointer'}}
                        type="checkbox" 
                        name="to_everyone" 
                        checked={to_everyone}
                        onChange={switchChange}
                    />
                    <label style={{margin:'0px 0px 0px 10px'}}>Send to everyone</label>
                </div>
            </div>

            <div style={{width:'100%', margin:'10px 0', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Block:</p>
                <div onClick={toggleBlockedUserModal} style={{width: '100%'}}>
                    <InputTag  
                        onAddTag ={onAddBlockedItemTag}
                        onDeleteTag = {onDeleteBlockedItemTag}
                        defaultTags={blockedTags}
                        placeholder="Don't send to.."
                    />
                </div>
                
            </div>


            <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Subject:</p>
                <input
                    type="text"
                    name="subject"
                    className="input_line"
                    placeholder="Enter a subject.."
                    value={subject}
                    onChange={e => onChange(e)}
                    style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                />
            </div>
            <div style={{width:'100%', display:'flex', flexDirection:'column', alignItems:'flex-start'}}>
                <p style={{color:'#808080', margin:'0 0 5px 5px'}}>Header:</p>
                <input
                    type="text"
                    name="header_1"
                    className="input_line"
                    placeholder="Header 1"
                    value={header_1}
                    onChange={e => onChange(e)}
                    style={{boxSizing: 'border-box', margin:'0', width:'100%', outline:'none', padding:'0 10px', height:'50px', background:'#fff', fontSize:'14px', border:'2px dashed #cecece', borderRadius:'5px'}}
                />
            </div>
        </div>
    )
}

Email_Headers_Block.propTypes = {
    email_queue: PropTypes.object.isRequired,
    toggleUserModal: PropTypes.func.isRequired,
    toggleBlockedUserModal: PropTypes.func.isRequired
}

const mapStateToProps = state => ({
    email_queue: state.email_queue
    
})

export default connect(mapStateToProps, { 
    // Connecting actions to the component
    toggleUserModal,
    toggleBlockedUserModal
})(Email_Headers_Block);
