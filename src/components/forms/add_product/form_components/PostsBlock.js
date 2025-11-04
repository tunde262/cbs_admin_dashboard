import React from 'react';
import PropTypes from 'prop-types';

import Modal_PostTable from '../../../tables/PostTable/modal/Modal_PostTable';

const ItemsBlock = ({
    setModal,
    page,
    handleItemModal
}) => {
    return (
        <div class="content-box">
            <div class="table-responsive table-filter">
                <Modal_PostTable 
                    page={page}
                    setModal={setModal} 
                    handleItemModal={handleItemModal}
                />
            </div>
        </div>
    )
}

ItemsBlock.propTypes = {

}

export default ItemsBlock
