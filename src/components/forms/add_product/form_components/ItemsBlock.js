import React from 'react';
import PropTypes from 'prop-types';

import ItemTable from '../../../tables/ItemTable/ItemTable';

const ItemsBlock = ({
    setModal,
    page,
    handleItemModal
}) => {
    return (
        <div class="content-box">
            <div class="table-responsive table-filter">
                <ItemTable 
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
