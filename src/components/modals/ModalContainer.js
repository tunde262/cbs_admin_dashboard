import React, { Fragment } from 'react'

const ModalContainer = ({ show, onClose, children }) => {
    return (
        <Fragment>

            {/* Show the modal container if the 'show' prop is true */}
            {show && (
                <div className="modal-container">
                    <div className={`overlay`} onClick={onClose} />
                    {children}
                </div>
            )}
        </Fragment>
    )
}

export default ModalContainer;
